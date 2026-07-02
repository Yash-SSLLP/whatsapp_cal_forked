/* Offline invite → calendar UI. All parsing runs locally via InviteKit
   (parser.bundle.js). Events are added through the phone's own calendar app via
   the AndroidCal native bridge — no server, no login, no internet required. */

(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var K = window.InviteKit;

  var els = {
    text: $('text'), parse: $('parse'), clear: $('clear'),
    result: $('result'), detect: $('detect'),
    title: $('f-title'), date: $('f-date'), time: $('f-time'),
    loc: $('f-loc'), host: $('f-host'),
    needDate: $('need-date'), needTime: $('need-time'), needLoc: $('need-loc'),
    locHint: $('loc-hint'),
    add: $('add'), addWeb: $('add-web'), msg: $('msg'),
  };

  var current = null; // last parsed draft

  // --- date/time helpers (all in device-local time) ---
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function toDateInput(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function toTimeInput(d) { return pad(d.getHours()) + ':' + pad(d.getMinutes()); }

  // Combine the date + time inputs into a local Date (or null if no date).
  function readWhen() {
    if (!els.date.value) return { start: null, allDay: false };
    var parts = els.date.value.split('-');
    var y = +parts[0], mo = +parts[1] - 1, da = +parts[2];
    if (!els.time.value) {
      return { start: new Date(y, mo, da, 0, 0, 0, 0), allDay: true };
    }
    var t = els.time.value.split(':');
    return { start: new Date(y, mo, da, +t[0], +t[1], 0, 0), allDay: false };
  }

  function showMsg(text, warn) {
    els.msg.textContent = text;
    els.msg.className = 'msg' + (warn ? ' warn' : '');
    els.msg.classList.remove('hidden');
  }

  // --- render a parsed draft into the editable review card ---
  function render(draft) {
    current = draft;
    els.msg.classList.add('hidden');

    var det = K.detectInvite(draft.rawText);
    if (det.isInvite) {
      els.detect.className = 'detect yes';
      els.detect.textContent = '✓ Looks like an invite. Review the details, then add it.';
    } else {
      els.detect.className = 'detect no';
      els.detect.textContent = "This didn't look much like an invite — check the details before adding.";
    }

    els.title.value = draft.title || '';
    els.host.value = draft.host || '';

    if (draft.start) {
      var s = new Date(draft.start);
      els.date.value = toDateInput(s);
      els.time.value = draft.dateTimeAmbiguous ? '' : toTimeInput(s);
    } else {
      els.date.value = '';
      els.time.value = '';
    }

    var needsDate = !draft.start;
    var needsTime = !!draft.start && draft.dateTimeAmbiguous;
    var needsLoc = draft.location && draft.location.needsUserInput;

    els.needDate.classList.toggle('hidden', !needsDate);
    els.needTime.classList.toggle('hidden', !needsTime);
    els.needLoc.classList.toggle('hidden', !needsLoc);
    els.date.classList.toggle('flag', needsDate);
    els.time.classList.toggle('flag', needsTime);

    var locVal = draft.location ? (draft.location.value || '') : '';
    els.loc.value = locVal;
    els.loc.classList.toggle('flag', !!needsLoc);
    els.locHint.classList.toggle('hidden', !needsLoc);

    els.result.classList.remove('hidden');
    els.result.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Build a draft object (server-shaped) from the current edited fields.
  function collect() {
    var when = readWhen();
    var start = when.start;
    var end = start ? new Date(start.getTime() + 2 * 60 * 60 * 1000) : null;

    var locText = els.loc.value.trim();
    var location = locText ? K.classifyLocation(locText) : { value: '', mapsLink: null, needsUserInput: true };
    // Give a vague-but-typed location a usable Maps search link.
    if (location && location.value && !location.mapsLink && location.needsUserInput) {
      location.mapsLink = K.mapsSearchLink(location.value);
    }

    return {
      title: els.title.value.trim() || 'Event',
      host: els.host.value.trim(),
      start: start ? start.toISOString() : null,
      end: end ? end.toISOString() : null,
      allDay: when.allDay,
      location: location,
      rawText: current ? current.rawText : '',
    };
  }

  function description(draft) {
    var lines = [];
    if (draft.host) lines.push('Host: ' + draft.host);
    if (draft.location && draft.location.mapsLink) lines.push('Map: ' + draft.location.mapsLink);
    if (draft.rawText) lines.push('\n--- Original message ---\n' + draft.rawText);
    return lines.join('\n').trim();
  }

  // --- actions ---
  function doParse() {
    var text = els.text.value.trim();
    if (!text) { els.text.focus(); return; }
    render(K.parseInvite(text, { source: 'manual' }));
  }

  function addToCalendar() {
    var draft = collect();
    if (!draft.start) { showMsg('Please set a date first.', true); els.date.focus(); return; }

    var loc = draft.location || {};
    var locStr = loc.value || loc.mapsLink || '';

    if (window.AndroidCal && typeof window.AndroidCal.addEvent === 'function') {
      var payload = {
        title: draft.title,
        startMillis: new Date(draft.start).getTime(),
        endMillis: new Date(draft.end).getTime(),
        allDay: !!draft.allDay,
        location: locStr,
        description: description(draft),
        reminders: [24 * 60, 4 * 60], // 1 day + 4 hours before
      };
      showMsg('Opening your calendar…');
      window.AndroidCal.addEvent(JSON.stringify(payload));
    } else {
      // Not inside the app (e.g. desktop preview) — fall back to the web link.
      openWeb(draft);
    }
  }

  function openWeb(draft) {
    draft = draft || collect();
    if (!draft.start) { showMsg('Please set a date first.', true); els.date.focus(); return; }
    var url = K.calendarTemplateLink(draft);
    if (window.AndroidCal && typeof window.AndroidCal.openUrl === 'function') {
      window.AndroidCal.openUrl(url);
    } else {
      window.open(url, '_blank');
    }
  }

  // Native calls this back after attempting the calendar insert.
  window.__calResult = function (ok, message) {
    showMsg(message || (ok ? '✅ Added to your calendar.' : 'Could not add the event.'), !ok);
  };

  // Android hands shared text (from WhatsApp "Share") to the page here.
  window.receiveSharedText = function (text) {
    if (!text) return;
    els.text.value = text;
    doParse();
  };

  // --- wire up ---
  els.parse.addEventListener('click', doParse);
  els.clear.addEventListener('click', function () {
    els.text.value = '';
    els.result.classList.add('hidden');
    els.text.focus();
  });
  els.add.addEventListener('click', addToCalendar);
  els.addWeb.addEventListener('click', function () { openWeb(); });

  // If the native shell staged shared text before this script loaded, use it now.
  if (window.__pendingSharedText) {
    var pending = window.__pendingSharedText;
    window.__pendingSharedText = null;
    window.receiveSharedText(pending);
  }
})();
