(() => {
  var __defProp = Object.defineProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // node_modules/chrono-node/dist/esm/types.js
  var Meridiem;
  (function(Meridiem2) {
    Meridiem2[Meridiem2["AM"] = 0] = "AM";
    Meridiem2[Meridiem2["PM"] = 1] = "PM";
  })(Meridiem || (Meridiem = {}));
  var Weekday;
  (function(Weekday2) {
    Weekday2[Weekday2["SUNDAY"] = 0] = "SUNDAY";
    Weekday2[Weekday2["MONDAY"] = 1] = "MONDAY";
    Weekday2[Weekday2["TUESDAY"] = 2] = "TUESDAY";
    Weekday2[Weekday2["WEDNESDAY"] = 3] = "WEDNESDAY";
    Weekday2[Weekday2["THURSDAY"] = 4] = "THURSDAY";
    Weekday2[Weekday2["FRIDAY"] = 5] = "FRIDAY";
    Weekday2[Weekday2["SATURDAY"] = 6] = "SATURDAY";
  })(Weekday || (Weekday = {}));
  var Month;
  (function(Month2) {
    Month2[Month2["JANUARY"] = 1] = "JANUARY";
    Month2[Month2["FEBRUARY"] = 2] = "FEBRUARY";
    Month2[Month2["MARCH"] = 3] = "MARCH";
    Month2[Month2["APRIL"] = 4] = "APRIL";
    Month2[Month2["MAY"] = 5] = "MAY";
    Month2[Month2["JUNE"] = 6] = "JUNE";
    Month2[Month2["JULY"] = 7] = "JULY";
    Month2[Month2["AUGUST"] = 8] = "AUGUST";
    Month2[Month2["SEPTEMBER"] = 9] = "SEPTEMBER";
    Month2[Month2["OCTOBER"] = 10] = "OCTOBER";
    Month2[Month2["NOVEMBER"] = 11] = "NOVEMBER";
    Month2[Month2["DECEMBER"] = 12] = "DECEMBER";
  })(Month || (Month = {}));

  // node_modules/chrono-node/dist/esm/utils/dates.js
  function assignSimilarDate(component, target) {
    component.assign("day", target.getDate());
    component.assign("month", target.getMonth() + 1);
    component.assign("year", target.getFullYear());
  }
  function assignSimilarTime(component, target) {
    component.assign("hour", target.getHours());
    component.assign("minute", target.getMinutes());
    component.assign("second", target.getSeconds());
    component.assign("millisecond", target.getMilliseconds());
    component.assign("meridiem", target.getHours() < 12 ? Meridiem.AM : Meridiem.PM);
  }
  function implySimilarDate(component, target) {
    component.imply("day", target.getDate());
    component.imply("month", target.getMonth() + 1);
    component.imply("year", target.getFullYear());
  }
  function implySimilarTime(component, target) {
    component.imply("hour", target.getHours());
    component.imply("minute", target.getMinutes());
    component.imply("second", target.getSeconds());
    component.imply("millisecond", target.getMilliseconds());
    component.imply("meridiem", target.getHours() < 12 ? Meridiem.AM : Meridiem.PM);
  }

  // node_modules/chrono-node/dist/esm/timezone.js
  var TIMEZONE_ABBR_MAP = {
    ACDT: 630,
    ACST: 570,
    ADT: -180,
    AEDT: 660,
    AEST: 600,
    AFT: 270,
    AKDT: -480,
    AKST: -540,
    ALMT: 360,
    AMST: -180,
    AMT: -240,
    ANAST: 720,
    ANAT: 720,
    AQTT: 300,
    ART: -180,
    AST: -240,
    AWDT: 540,
    AWST: 480,
    AZOST: 0,
    AZOT: -60,
    AZST: 300,
    AZT: 240,
    BNT: 480,
    BOT: -240,
    BRST: -120,
    BRT: -180,
    BST: 60,
    BTT: 360,
    CAST: 480,
    CAT: 120,
    CCT: 390,
    CDT: -300,
    CEST: 120,
    CET: {
      timezoneOffsetDuringDst: 2 * 60,
      timezoneOffsetNonDst: 60,
      dstStart: (year) => getLastWeekdayOfMonth(year, Month.MARCH, Weekday.SUNDAY, 2),
      dstEnd: (year) => getLastWeekdayOfMonth(year, Month.OCTOBER, Weekday.SUNDAY, 3)
    },
    CHADT: 825,
    CHAST: 765,
    CKT: -600,
    CLST: -180,
    CLT: -240,
    COT: -300,
    CST: -360,
    CT: {
      timezoneOffsetDuringDst: -5 * 60,
      timezoneOffsetNonDst: -6 * 60,
      dstStart: (year) => getNthWeekdayOfMonth(year, Month.MARCH, Weekday.SUNDAY, 2, 2),
      dstEnd: (year) => getNthWeekdayOfMonth(year, Month.NOVEMBER, Weekday.SUNDAY, 1, 2)
    },
    CVT: -60,
    CXT: 420,
    ChST: 600,
    DAVT: 420,
    EASST: -300,
    EAST: -360,
    EAT: 180,
    ECT: -300,
    EDT: -240,
    EEST: 180,
    EET: 120,
    EGST: 0,
    EGT: -60,
    EST: -300,
    ET: {
      timezoneOffsetDuringDst: -4 * 60,
      timezoneOffsetNonDst: -5 * 60,
      dstStart: (year) => getNthWeekdayOfMonth(year, Month.MARCH, Weekday.SUNDAY, 2, 2),
      dstEnd: (year) => getNthWeekdayOfMonth(year, Month.NOVEMBER, Weekday.SUNDAY, 1, 2)
    },
    FJST: 780,
    FJT: 720,
    FKST: -180,
    FKT: -240,
    FNT: -120,
    GALT: -360,
    GAMT: -540,
    GET: 240,
    GFT: -180,
    GILT: 720,
    GMT: 0,
    GST: 240,
    GYT: -240,
    HAA: -180,
    HAC: -300,
    HADT: -540,
    HAE: -240,
    HAP: -420,
    HAR: -360,
    HAST: -600,
    HAT: -90,
    HAY: -480,
    HKT: 480,
    HLV: -210,
    HNA: -240,
    HNC: -360,
    HNE: -300,
    HNP: -480,
    HNR: -420,
    HNT: -150,
    HNY: -540,
    HOVT: 420,
    ICT: 420,
    IDT: 180,
    IOT: 360,
    IRDT: 270,
    IRKST: 540,
    IRKT: 540,
    IRST: 210,
    IST: 330,
    JST: 540,
    KGT: 360,
    KRAST: 480,
    KRAT: 480,
    KST: 540,
    KUYT: 240,
    LHDT: 660,
    LHST: 630,
    LINT: 840,
    MAGST: 720,
    MAGT: 720,
    MART: -510,
    MAWT: 300,
    MDT: -360,
    MESZ: 120,
    MEZ: 60,
    MHT: 720,
    MMT: 390,
    MSD: 240,
    MSK: 180,
    MST: -420,
    MT: {
      timezoneOffsetDuringDst: -6 * 60,
      timezoneOffsetNonDst: -7 * 60,
      dstStart: (year) => getNthWeekdayOfMonth(year, Month.MARCH, Weekday.SUNDAY, 2, 2),
      dstEnd: (year) => getNthWeekdayOfMonth(year, Month.NOVEMBER, Weekday.SUNDAY, 1, 2)
    },
    MUT: 240,
    MVT: 300,
    MYT: 480,
    NCT: 660,
    NDT: -90,
    NFT: 690,
    NOVST: 420,
    NOVT: 360,
    NPT: 345,
    NST: -150,
    NUT: -660,
    NZDT: 780,
    NZST: 720,
    OMSST: 420,
    OMST: 420,
    PDT: -420,
    PET: -300,
    PETST: 720,
    PETT: 720,
    PGT: 600,
    PHOT: 780,
    PHT: 480,
    PKT: 300,
    PMDT: -120,
    PMST: -180,
    PONT: 660,
    PST: -480,
    PT: {
      timezoneOffsetDuringDst: -7 * 60,
      timezoneOffsetNonDst: -8 * 60,
      dstStart: (year) => getNthWeekdayOfMonth(year, Month.MARCH, Weekday.SUNDAY, 2, 2),
      dstEnd: (year) => getNthWeekdayOfMonth(year, Month.NOVEMBER, Weekday.SUNDAY, 1, 2)
    },
    PWT: 540,
    PYST: -180,
    PYT: -240,
    RET: 240,
    SAMT: 240,
    SAST: 120,
    SBT: 660,
    SCT: 240,
    SGT: 480,
    SRT: -180,
    SST: -660,
    TAHT: -600,
    TFT: 300,
    TJT: 300,
    TKT: 780,
    TLT: 540,
    TMT: 300,
    TVT: 720,
    ULAT: 480,
    UTC: 0,
    UYST: -120,
    UYT: -180,
    UZT: 300,
    VET: -210,
    VLAST: 660,
    VLAT: 660,
    VUT: 660,
    WAST: 120,
    WAT: 60,
    WEST: 60,
    WESZ: 60,
    WET: 0,
    WEZ: 0,
    WFT: 720,
    WGST: -120,
    WGT: -180,
    WIB: 420,
    WIT: 540,
    WITA: 480,
    WST: 780,
    WT: 0,
    YAKST: 600,
    YAKT: 600,
    YAPT: 600,
    YEKST: 360,
    YEKT: 360
  };
  function getNthWeekdayOfMonth(year, month, weekday, n, hour = 0) {
    let dayOfMonth = 0;
    let i = 0;
    while (i < n) {
      dayOfMonth++;
      const date = new Date(year, month - 1, dayOfMonth);
      if (date.getDay() === weekday)
        i++;
    }
    return new Date(year, month - 1, dayOfMonth, hour);
  }
  function getLastWeekdayOfMonth(year, month, weekday, hour = 0) {
    const oneIndexedWeekday = weekday === 0 ? 7 : weekday;
    const date = new Date(year, month - 1 + 1, 1, 12);
    const firstWeekdayNextMonth = date.getDay() === 0 ? 7 : date.getDay();
    let dayDiff;
    if (firstWeekdayNextMonth === oneIndexedWeekday)
      dayDiff = 7;
    else if (firstWeekdayNextMonth < oneIndexedWeekday)
      dayDiff = 7 + firstWeekdayNextMonth - oneIndexedWeekday;
    else
      dayDiff = firstWeekdayNextMonth - oneIndexedWeekday;
    date.setDate(date.getDate() - dayDiff);
    return new Date(year, month - 1, date.getDate(), hour);
  }
  function toTimezoneOffset(timezoneInput, date, timezoneOverrides = {}) {
    var _a;
    if (timezoneInput == null) {
      return null;
    }
    if (typeof timezoneInput === "number") {
      return timezoneInput;
    }
    const matchedTimezone = (_a = timezoneOverrides[timezoneInput]) != null ? _a : TIMEZONE_ABBR_MAP[timezoneInput];
    if (matchedTimezone == null) {
      return null;
    }
    if (typeof matchedTimezone == "number") {
      return matchedTimezone;
    }
    if (date == null) {
      return null;
    }
    if (date > matchedTimezone.dstStart(date.getFullYear()) && !(date > matchedTimezone.dstEnd(date.getFullYear()))) {
      return matchedTimezone.timezoneOffsetDuringDst;
    }
    return matchedTimezone.timezoneOffsetNonDst;
  }

  // node_modules/chrono-node/dist/esm/calculation/duration.js
  var EmptyDuration = {
    day: 0,
    second: 0,
    millisecond: 0
  };
  function addDuration(ref, duration) {
    var _a, _b, _c, _d, _e, _f, _g;
    let date = new Date(ref);
    if (duration["y"]) {
      duration["year"] = duration["y"];
      delete duration["y"];
    }
    if (duration["mo"]) {
      duration["month"] = duration["mo"];
      delete duration["mo"];
    }
    if (duration["M"]) {
      duration["month"] = duration["M"];
      delete duration["M"];
    }
    if (duration["w"]) {
      duration["week"] = duration["w"];
      delete duration["w"];
    }
    if (duration["d"]) {
      duration["day"] = duration["d"];
      delete duration["d"];
    }
    if (duration["h"]) {
      duration["hour"] = duration["h"];
      delete duration["h"];
    }
    if (duration["m"]) {
      duration["minute"] = duration["m"];
      delete duration["m"];
    }
    if (duration["s"]) {
      duration["second"] = duration["s"];
      delete duration["s"];
    }
    if (duration["ms"]) {
      duration["millisecond"] = duration["ms"];
      delete duration["ms"];
    }
    if ("year" in duration) {
      const floor = Math.floor(duration["year"]);
      date.setFullYear(date.getFullYear() + floor);
      const remainingFraction = duration["year"] - floor;
      if (remainingFraction > 0) {
        duration.month = (_a = duration == null ? void 0 : duration.month) != null ? _a : 0;
        duration.month += remainingFraction * 12;
      }
    }
    if ("quarter" in duration) {
      const floor = Math.floor(duration["quarter"]);
      date.setMonth(date.getMonth() + floor * 3);
    }
    if ("month" in duration) {
      const floor = Math.floor(duration["month"]);
      date.setMonth(date.getMonth() + floor);
      const remainingFraction = duration["month"] - floor;
      if (remainingFraction > 0) {
        duration.week = (_b = duration == null ? void 0 : duration.week) != null ? _b : 0;
        duration.week += remainingFraction * 4;
      }
    }
    if ("week" in duration) {
      const floor = Math.floor(duration["week"]);
      date.setDate(date.getDate() + floor * 7);
      const remainingFraction = duration["week"] - floor;
      if (remainingFraction > 0) {
        duration.day = (_c = duration == null ? void 0 : duration.day) != null ? _c : 0;
        duration.day += Math.round(remainingFraction * 7);
      }
    }
    if ("day" in duration) {
      const floor = Math.floor(duration["day"]);
      date.setDate(date.getDate() + floor);
      const remainingFraction = duration["day"] - floor;
      if (remainingFraction > 0) {
        duration.hour = (_d = duration == null ? void 0 : duration.hour) != null ? _d : 0;
        duration.hour += Math.round(remainingFraction * 24);
      }
    }
    if ("hour" in duration) {
      const floor = Math.floor(duration["hour"]);
      date.setHours(date.getHours() + floor);
      const remainingFraction = duration["hour"] - floor;
      if (remainingFraction > 0) {
        duration.minute = (_e = duration == null ? void 0 : duration.minute) != null ? _e : 0;
        duration.minute += Math.round(remainingFraction * 60);
      }
    }
    if ("minute" in duration) {
      const floor = Math.floor(duration["minute"]);
      date.setMinutes(date.getMinutes() + floor);
      const remainingFraction = duration["minute"] - floor;
      if (remainingFraction > 0) {
        duration.second = (_f = duration == null ? void 0 : duration.second) != null ? _f : 0;
        duration.second += Math.round(remainingFraction * 60);
      }
    }
    if ("second" in duration) {
      const floor = Math.floor(duration["second"]);
      date.setSeconds(date.getSeconds() + floor);
      const remainingFraction = duration["second"] - floor;
      if (remainingFraction > 0) {
        duration.millisecond = (_g = duration == null ? void 0 : duration.millisecond) != null ? _g : 0;
        duration.millisecond += Math.round(remainingFraction * 1e3);
      }
    }
    if ("millisecond" in duration) {
      const floor = Math.floor(duration["millisecond"]);
      date.setMilliseconds(date.getMilliseconds() + floor);
    }
    return date;
  }
  function reverseDuration(duration) {
    const reversed = {};
    for (const key in duration) {
      reversed[key] = -duration[key];
    }
    return reversed;
  }

  // node_modules/chrono-node/dist/esm/results.js
  var ReferenceWithTimezone = class _ReferenceWithTimezone {
    constructor(instant, timezoneOffset) {
      __publicField(this, "instant");
      __publicField(this, "timezoneOffset");
      this.instant = instant != null ? instant : /* @__PURE__ */ new Date();
      this.timezoneOffset = timezoneOffset != null ? timezoneOffset : null;
    }
    static fromDate(date) {
      return new _ReferenceWithTimezone(date);
    }
    static fromInput(input, timezoneOverrides) {
      var _a;
      if (input instanceof Date) {
        return _ReferenceWithTimezone.fromDate(input);
      }
      const instant = (_a = input == null ? void 0 : input.instant) != null ? _a : /* @__PURE__ */ new Date();
      const timezoneOffset = toTimezoneOffset(input == null ? void 0 : input.timezone, instant, timezoneOverrides);
      return new _ReferenceWithTimezone(instant, timezoneOffset);
    }
    getDateWithAdjustedTimezone() {
      const date = new Date(this.instant);
      if (this.timezoneOffset !== null) {
        date.setMinutes(date.getMinutes() - this.getSystemTimezoneAdjustmentMinute(this.instant));
      }
      return date;
    }
    getSystemTimezoneAdjustmentMinute(date, overrideTimezoneOffset) {
      var _a;
      if (!date) {
        date = /* @__PURE__ */ new Date();
      }
      const currentTimezoneOffset = -date.getTimezoneOffset();
      const targetTimezoneOffset = (_a = overrideTimezoneOffset != null ? overrideTimezoneOffset : this.timezoneOffset) != null ? _a : currentTimezoneOffset;
      return currentTimezoneOffset - targetTimezoneOffset;
    }
    getTimezoneOffset() {
      var _a;
      return (_a = this.timezoneOffset) != null ? _a : -this.instant.getTimezoneOffset();
    }
  };
  var ParsingComponents = class _ParsingComponents {
    constructor(reference, knownComponents) {
      __publicField(this, "knownValues");
      __publicField(this, "impliedValues");
      __publicField(this, "reference");
      __publicField(this, "_tags", /* @__PURE__ */ new Set());
      this.reference = reference;
      this.knownValues = {};
      this.impliedValues = {};
      if (knownComponents) {
        for (const key in knownComponents) {
          this.knownValues[key] = knownComponents[key];
        }
      }
      const date = reference.getDateWithAdjustedTimezone();
      this.imply("day", date.getDate());
      this.imply("month", date.getMonth() + 1);
      this.imply("year", date.getFullYear());
      this.imply("hour", 12);
      this.imply("minute", 0);
      this.imply("second", 0);
      this.imply("millisecond", 0);
    }
    static createRelativeFromReference(reference, duration = EmptyDuration) {
      let date = addDuration(reference.getDateWithAdjustedTimezone(), duration);
      const components = new _ParsingComponents(reference);
      components.addTag("result/relativeDate");
      if ("hour" in duration || "minute" in duration || "second" in duration || "millisecond" in duration) {
        components.addTag("result/relativeDateAndTime");
        assignSimilarTime(components, date);
        assignSimilarDate(components, date);
        components.assign("timezoneOffset", reference.getTimezoneOffset());
      } else {
        implySimilarTime(components, date);
        components.imply("timezoneOffset", reference.getTimezoneOffset());
        if ("day" in duration) {
          components.assign("day", date.getDate());
          components.assign("month", date.getMonth() + 1);
          components.assign("year", date.getFullYear());
          components.assign("weekday", date.getDay());
        } else if ("week" in duration) {
          components.assign("day", date.getDate());
          components.assign("month", date.getMonth() + 1);
          components.assign("year", date.getFullYear());
          components.imply("weekday", date.getDay());
        } else {
          components.imply("day", date.getDate());
          if ("month" in duration) {
            components.assign("month", date.getMonth() + 1);
            components.assign("year", date.getFullYear());
          } else {
            components.imply("month", date.getMonth() + 1);
            if ("year" in duration) {
              components.assign("year", date.getFullYear());
            } else {
              components.imply("year", date.getFullYear());
            }
          }
        }
      }
      return components;
    }
    get(component) {
      if (component in this.knownValues) {
        return this.knownValues[component];
      }
      if (component in this.impliedValues) {
        return this.impliedValues[component];
      }
      return null;
    }
    isCertain(component) {
      return component in this.knownValues;
    }
    getCertainComponents() {
      return Object.keys(this.knownValues);
    }
    imply(component, value) {
      if (component in this.knownValues) {
        return this;
      }
      this.impliedValues[component] = value;
      return this;
    }
    assign(component, value) {
      this.knownValues[component] = value;
      delete this.impliedValues[component];
      return this;
    }
    addDurationAsImplied(duration) {
      const currentDate = this.dateWithoutTimezoneAdjustment();
      const date = addDuration(currentDate, duration);
      if ("day" in duration || "week" in duration || "month" in duration || "year" in duration) {
        this.delete(["day", "weekday", "month", "year"]);
        this.imply("day", date.getDate());
        this.imply("weekday", date.getDay());
        this.imply("month", date.getMonth() + 1);
        this.imply("year", date.getFullYear());
      }
      if ("second" in duration || "minute" in duration || "hour" in duration) {
        this.delete(["second", "minute", "hour"]);
        this.imply("second", date.getSeconds());
        this.imply("minute", date.getMinutes());
        this.imply("hour", date.getHours());
      }
      return this;
    }
    delete(components) {
      if (typeof components === "string") {
        components = [components];
      }
      for (const component of components) {
        delete this.knownValues[component];
        delete this.impliedValues[component];
      }
    }
    clone() {
      const component = new _ParsingComponents(this.reference);
      component.knownValues = {};
      component.impliedValues = {};
      for (const key in this.knownValues) {
        component.knownValues[key] = this.knownValues[key];
      }
      for (const key in this.impliedValues) {
        component.impliedValues[key] = this.impliedValues[key];
      }
      return component;
    }
    isOnlyDate() {
      return !this.isCertain("hour") && !this.isCertain("minute") && !this.isCertain("second");
    }
    isOnlyTime() {
      return !this.isCertain("weekday") && !this.isCertain("day") && !this.isCertain("month") && !this.isCertain("year");
    }
    isOnlyWeekdayComponent() {
      return this.isCertain("weekday") && !this.isCertain("day") && !this.isCertain("month");
    }
    isDateWithUnknownYear() {
      return this.isCertain("month") && !this.isCertain("year");
    }
    isValidDate() {
      const date = this.dateWithoutTimezoneAdjustment();
      if (date.getFullYear() !== this.get("year"))
        return false;
      if (date.getMonth() !== this.get("month") - 1)
        return false;
      if (date.getDate() !== this.get("day"))
        return false;
      if (this.get("hour") != null && date.getHours() != this.get("hour"))
        return false;
      if (this.get("minute") != null && date.getMinutes() != this.get("minute"))
        return false;
      return true;
    }
    toString() {
      return `[ParsingComponents {
            tags: ${JSON.stringify(Array.from(this._tags).sort())}, 
            knownValues: ${JSON.stringify(this.knownValues)}, 
            impliedValues: ${JSON.stringify(this.impliedValues)}}, 
            reference: ${JSON.stringify(this.reference)}]`;
    }
    date() {
      const date = this.dateWithoutTimezoneAdjustment();
      const timezoneAdjustment = this.reference.getSystemTimezoneAdjustmentMinute(date, this.get("timezoneOffset"));
      return new Date(date.getTime() + timezoneAdjustment * 6e4);
    }
    addTag(tag) {
      this._tags.add(tag);
      return this;
    }
    addTags(tags) {
      for (const tag of tags) {
        this._tags.add(tag);
      }
      return this;
    }
    tags() {
      return new Set(this._tags);
    }
    dateWithoutTimezoneAdjustment() {
      const date = new Date(this.get("year"), this.get("month") - 1, this.get("day"), this.get("hour"), this.get("minute"), this.get("second"), this.get("millisecond"));
      date.setFullYear(this.get("year"));
      return date;
    }
  };
  var ParsingResult = class _ParsingResult {
    constructor(reference, index, text, start, end) {
      __publicField(this, "refDate");
      __publicField(this, "index");
      __publicField(this, "text");
      __publicField(this, "reference");
      __publicField(this, "start");
      __publicField(this, "end");
      this.reference = reference;
      this.refDate = reference.instant;
      this.index = index;
      this.text = text;
      this.start = start || new ParsingComponents(reference);
      this.end = end;
    }
    clone() {
      const result = new _ParsingResult(this.reference, this.index, this.text);
      result.start = this.start ? this.start.clone() : null;
      result.end = this.end ? this.end.clone() : null;
      return result;
    }
    date() {
      return this.start.date();
    }
    addTag(tag) {
      this.start.addTag(tag);
      if (this.end) {
        this.end.addTag(tag);
      }
      return this;
    }
    addTags(tags) {
      this.start.addTags(tags);
      if (this.end) {
        this.end.addTags(tags);
      }
      return this;
    }
    tags() {
      const combinedTags = new Set(this.start.tags());
      if (this.end) {
        for (const tag of this.end.tags()) {
          combinedTags.add(tag);
        }
      }
      return combinedTags;
    }
    toString() {
      const tags = Array.from(this.tags()).sort();
      return `[ParsingResult {index: ${this.index}, text: '${this.text}', tags: ${JSON.stringify(tags)} ...}]`;
    }
  };

  // node_modules/chrono-node/dist/esm/utils/pattern.js
  function repeatedTimeunitPattern(prefix, singleTimeunitPattern, connectorPattern = "\\s{0,5},?\\s{0,5}") {
    const singleTimeunitPatternNoCapture = singleTimeunitPattern.replace(/\((?!\?)/g, "(?:");
    return `${prefix}${singleTimeunitPatternNoCapture}(?:${connectorPattern}${singleTimeunitPatternNoCapture}){0,10}`;
  }
  function extractTerms(dictionary) {
    let keys;
    if (dictionary instanceof Array) {
      keys = [...dictionary];
    } else if (dictionary instanceof Map) {
      keys = Array.from(dictionary.keys());
    } else {
      keys = Object.keys(dictionary);
    }
    return keys;
  }
  function matchAnyPattern(dictionary) {
    const joinedTerms = extractTerms(dictionary).sort((a, b) => b.length - a.length).join("|").replace(/\./g, "\\.");
    return `(?:${joinedTerms})`;
  }

  // node_modules/chrono-node/dist/esm/calculation/years.js
  function findMostLikelyADYear(yearNumber) {
    if (yearNumber < 100) {
      if (yearNumber > 50) {
        yearNumber = yearNumber + 1900;
      } else {
        yearNumber = yearNumber + 2e3;
      }
    }
    return yearNumber;
  }
  function findYearClosestToRef(refDate, day, month) {
    let date = new Date(refDate);
    date.setMonth(month - 1);
    date.setDate(day);
    const nextYear = addDuration(date, { "year": 1 });
    const lastYear = addDuration(date, { "year": -1 });
    if (Math.abs(nextYear.getTime() - refDate.getTime()) < Math.abs(date.getTime() - refDate.getTime())) {
      date = nextYear;
    } else if (Math.abs(lastYear.getTime() - refDate.getTime()) < Math.abs(date.getTime() - refDate.getTime())) {
      date = lastYear;
    }
    return date.getFullYear();
  }

  // node_modules/chrono-node/dist/esm/locales/en/constants.js
  var WEEKDAY_DICTIONARY = {
    sunday: 0,
    sun: 0,
    "sun.": 0,
    monday: 1,
    mon: 1,
    "mon.": 1,
    tuesday: 2,
    tue: 2,
    "tue.": 2,
    wednesday: 3,
    wed: 3,
    "wed.": 3,
    thursday: 4,
    thurs: 4,
    "thurs.": 4,
    thur: 4,
    "thur.": 4,
    thu: 4,
    "thu.": 4,
    friday: 5,
    fri: 5,
    "fri.": 5,
    saturday: 6,
    sat: 6,
    "sat.": 6
  };
  var FULL_MONTH_NAME_DICTIONARY = {
    january: 1,
    february: 2,
    march: 3,
    april: 4,
    may: 5,
    june: 6,
    july: 7,
    august: 8,
    september: 9,
    october: 10,
    november: 11,
    december: 12
  };
  var MONTH_DICTIONARY = {
    ...FULL_MONTH_NAME_DICTIONARY,
    jan: 1,
    "jan.": 1,
    feb: 2,
    "feb.": 2,
    mar: 3,
    "mar.": 3,
    apr: 4,
    "apr.": 4,
    jun: 6,
    "jun.": 6,
    jul: 7,
    "jul.": 7,
    aug: 8,
    "aug.": 8,
    sep: 9,
    "sep.": 9,
    sept: 9,
    "sept.": 9,
    oct: 10,
    "oct.": 10,
    nov: 11,
    "nov.": 11,
    dec: 12,
    "dec.": 12
  };
  var INTEGER_WORD_DICTIONARY = {
    one: 1,
    two: 2,
    three: 3,
    four: 4,
    five: 5,
    six: 6,
    seven: 7,
    eight: 8,
    nine: 9,
    ten: 10,
    eleven: 11,
    twelve: 12
  };
  var ORDINAL_WORD_DICTIONARY = {
    first: 1,
    second: 2,
    third: 3,
    fourth: 4,
    fifth: 5,
    sixth: 6,
    seventh: 7,
    eighth: 8,
    ninth: 9,
    tenth: 10,
    eleventh: 11,
    twelfth: 12,
    thirteenth: 13,
    fourteenth: 14,
    fifteenth: 15,
    sixteenth: 16,
    seventeenth: 17,
    eighteenth: 18,
    nineteenth: 19,
    twentieth: 20,
    "twenty first": 21,
    "twenty-first": 21,
    "twenty second": 22,
    "twenty-second": 22,
    "twenty third": 23,
    "twenty-third": 23,
    "twenty fourth": 24,
    "twenty-fourth": 24,
    "twenty fifth": 25,
    "twenty-fifth": 25,
    "twenty sixth": 26,
    "twenty-sixth": 26,
    "twenty seventh": 27,
    "twenty-seventh": 27,
    "twenty eighth": 28,
    "twenty-eighth": 28,
    "twenty ninth": 29,
    "twenty-ninth": 29,
    "thirtieth": 30,
    "thirty first": 31,
    "thirty-first": 31
  };
  var TIME_UNIT_DICTIONARY_NO_ABBR = {
    second: "second",
    seconds: "second",
    minute: "minute",
    minutes: "minute",
    hour: "hour",
    hours: "hour",
    day: "day",
    days: "day",
    week: "week",
    weeks: "week",
    month: "month",
    months: "month",
    quarter: "quarter",
    quarters: "quarter",
    year: "year",
    years: "year"
  };
  var TIME_UNIT_DICTIONARY = {
    s: "second",
    sec: "second",
    second: "second",
    seconds: "second",
    m: "minute",
    min: "minute",
    mins: "minute",
    minute: "minute",
    minutes: "minute",
    h: "hour",
    hr: "hour",
    hrs: "hour",
    hour: "hour",
    hours: "hour",
    d: "day",
    day: "day",
    days: "day",
    w: "week",
    week: "week",
    weeks: "week",
    mo: "month",
    mon: "month",
    mos: "month",
    month: "month",
    months: "month",
    qtr: "quarter",
    quarter: "quarter",
    quarters: "quarter",
    y: "year",
    yr: "year",
    year: "year",
    years: "year",
    ...TIME_UNIT_DICTIONARY_NO_ABBR
  };
  var NUMBER_PATTERN = `(?:${matchAnyPattern(INTEGER_WORD_DICTIONARY)}|[0-9]+|[0-9]+\\.[0-9]+|half(?:\\s{0,2}an?)?|an?\\b(?:\\s{0,2}few)?|few|several|the|a?\\s{0,2}couple\\s{0,2}(?:of)?)`;
  function parseNumberPattern(match) {
    const num = match.toLowerCase();
    if (INTEGER_WORD_DICTIONARY[num] !== void 0) {
      return INTEGER_WORD_DICTIONARY[num];
    } else if (num === "a" || num === "an" || num == "the") {
      return 1;
    } else if (num.match(/few/)) {
      return 3;
    } else if (num.match(/half/)) {
      return 0.5;
    } else if (num.match(/couple/)) {
      return 2;
    } else if (num.match(/several/)) {
      return 7;
    }
    return parseFloat(num);
  }
  var ORDINAL_NUMBER_PATTERN = `(?:${matchAnyPattern(ORDINAL_WORD_DICTIONARY)}|[0-9]{1,2}(?:st|nd|rd|th)?)`;
  function parseOrdinalNumberPattern(match) {
    let num = match.toLowerCase();
    if (ORDINAL_WORD_DICTIONARY[num] !== void 0) {
      return ORDINAL_WORD_DICTIONARY[num];
    }
    num = num.replace(/(?:st|nd|rd|th)$/i, "");
    return parseInt(num);
  }
  var YEAR_PATTERN = `(?:[1-9][0-9]{0,3}\\s{0,2}(?:BE|AD|BC|BCE|CE)|[1-9][0-9]{3}|[5-9][0-9]|2[0-5])`;
  function parseYear(match) {
    if (/BE/i.test(match)) {
      match = match.replace(/BE/i, "");
      return parseInt(match) - 543;
    }
    if (/BCE?/i.test(match)) {
      match = match.replace(/BCE?/i, "");
      return -parseInt(match);
    }
    if (/(AD|CE)/i.test(match)) {
      match = match.replace(/(AD|CE)/i, "");
      return parseInt(match);
    }
    const rawYearNumber = parseInt(match);
    return findMostLikelyADYear(rawYearNumber);
  }
  var SINGLE_TIME_UNIT_PATTERN = `(${NUMBER_PATTERN})\\s{0,3}(${matchAnyPattern(TIME_UNIT_DICTIONARY)})`;
  var SINGLE_TIME_UNIT_REGEX = new RegExp(SINGLE_TIME_UNIT_PATTERN, "i");
  var SINGLE_TIME_UNIT_NO_ABBR_PATTERN = `(${NUMBER_PATTERN})\\s{0,3}(${matchAnyPattern(TIME_UNIT_DICTIONARY_NO_ABBR)})`;
  var TIME_UNIT_CONNECTOR_PATTERN = `\\s{0,5},?(?:\\s*and)?\\s{0,5}`;
  var TIME_UNITS_PATTERN = repeatedTimeunitPattern(`(?:(?:about|around)\\s{0,3})?`, SINGLE_TIME_UNIT_PATTERN, TIME_UNIT_CONNECTOR_PATTERN);
  var TIME_UNITS_NO_ABBR_PATTERN = repeatedTimeunitPattern(`(?:(?:about|around)\\s{0,3})?`, SINGLE_TIME_UNIT_NO_ABBR_PATTERN, TIME_UNIT_CONNECTOR_PATTERN);
  function parseDuration(timeunitText) {
    const fragments = {};
    let remainingText = timeunitText;
    let match = SINGLE_TIME_UNIT_REGEX.exec(remainingText);
    while (match) {
      collectDateTimeFragment(fragments, match);
      remainingText = remainingText.substring(match[0].length).trim();
      match = SINGLE_TIME_UNIT_REGEX.exec(remainingText);
    }
    if (Object.keys(fragments).length == 0) {
      return null;
    }
    return fragments;
  }
  function collectDateTimeFragment(fragments, match) {
    if (match[0].match(/^[a-zA-Z]+$/)) {
      return;
    }
    const num = parseNumberPattern(match[1]);
    const unit = TIME_UNIT_DICTIONARY[match[2].toLowerCase()];
    fragments[unit] = num;
  }

  // node_modules/chrono-node/dist/esm/common/parsers/AbstractParserWithWordBoundary.js
  var AbstractParserWithWordBoundaryChecking = class {
    constructor() {
      __publicField(this, "cachedInnerPattern", null);
      __publicField(this, "cachedPattern", null);
    }
    innerPatternHasChange(context, currentInnerPattern) {
      return this.innerPattern(context) !== currentInnerPattern;
    }
    patternLeftBoundary() {
      return `(\\W|^)`;
    }
    pattern(context) {
      if (this.cachedInnerPattern) {
        if (!this.innerPatternHasChange(context, this.cachedInnerPattern)) {
          return this.cachedPattern;
        }
      }
      this.cachedInnerPattern = this.innerPattern(context);
      this.cachedPattern = new RegExp(`${this.patternLeftBoundary()}${this.cachedInnerPattern.source}`, this.cachedInnerPattern.flags);
      return this.cachedPattern;
    }
    extract(context, match) {
      var _a;
      const header = (_a = match[1]) != null ? _a : "";
      match.index = match.index + header.length;
      match[0] = match[0].substring(header.length);
      for (let i = 2; i < match.length; i++) {
        match[i - 1] = match[i];
      }
      return this.innerExtract(context, match);
    }
  };

  // node_modules/chrono-node/dist/esm/locales/en/parsers/ENTimeUnitWithinFormatParser.js
  var PATTERN_WITH_OPTIONAL_PREFIX = new RegExp(`(?:(?:within|in|for)\\s*)?(?:(?:about|around|roughly|approximately|just)\\s*(?:~\\s*)?)?(${TIME_UNITS_PATTERN})(?=\\W|$)`, "i");
  var PATTERN_WITH_PREFIX = new RegExp(`(?:within|in|for)\\s*(?:(?:about|around|roughly|approximately|just)\\s*(?:~\\s*)?)?(${TIME_UNITS_PATTERN})(?=\\W|$)`, "i");
  var PATTERN_WITH_PREFIX_STRICT = new RegExp(`(?:within|in|for)\\s*(?:(?:about|around|roughly|approximately|just)\\s*(?:~\\s*)?)?(${TIME_UNITS_NO_ABBR_PATTERN})(?=\\W|$)`, "i");
  var ENTimeUnitWithinFormatParser = class extends AbstractParserWithWordBoundaryChecking {
    constructor(strictMode) {
      super();
      __publicField(this, "strictMode");
      this.strictMode = strictMode;
    }
    innerPattern(context) {
      if (this.strictMode) {
        return PATTERN_WITH_PREFIX_STRICT;
      }
      return context.option.forwardDate ? PATTERN_WITH_OPTIONAL_PREFIX : PATTERN_WITH_PREFIX;
    }
    innerExtract(context, match) {
      if (match[0].match(/^for\s*the\s*\w+/)) {
        return null;
      }
      const timeUnits = parseDuration(match[1]);
      if (!timeUnits) {
        return null;
      }
      return ParsingComponents.createRelativeFromReference(context.reference, timeUnits);
    }
  };

  // node_modules/chrono-node/dist/esm/locales/en/parsers/ENMonthNameLittleEndianParser.js
  var PATTERN = new RegExp(`(?:on\\s{0,3})?(${ORDINAL_NUMBER_PATTERN})(?:\\s{0,3}(?:to|\\-|\\\u2013|until|through|till)?\\s{0,3}(${ORDINAL_NUMBER_PATTERN}))?(?:-|/|\\s{0,3}(?:of)?\\s{0,3})(${matchAnyPattern(MONTH_DICTIONARY)})(?:(?:-|/|,?\\s{0,3})(${YEAR_PATTERN}(?!\\w)))?(?=\\W|$)`, "i");
  var DATE_GROUP = 1;
  var DATE_TO_GROUP = 2;
  var MONTH_NAME_GROUP = 3;
  var YEAR_GROUP = 4;
  var ENMonthNameLittleEndianParser = class extends AbstractParserWithWordBoundaryChecking {
    innerPattern() {
      return PATTERN;
    }
    innerExtract(context, match) {
      const result = context.createParsingResult(match.index, match[0]);
      const month = MONTH_DICTIONARY[match[MONTH_NAME_GROUP].toLowerCase()];
      const day = parseOrdinalNumberPattern(match[DATE_GROUP]);
      if (day > 31) {
        match.index = match.index + match[DATE_GROUP].length;
        return null;
      }
      result.start.assign("month", month);
      result.start.assign("day", day);
      if (match[YEAR_GROUP]) {
        const yearNumber = parseYear(match[YEAR_GROUP]);
        result.start.assign("year", yearNumber);
      } else {
        const year = findYearClosestToRef(context.refDate, day, month);
        result.start.imply("year", year);
      }
      if (match[DATE_TO_GROUP]) {
        const endDate = parseOrdinalNumberPattern(match[DATE_TO_GROUP]);
        result.end = result.start.clone();
        result.end.assign("day", endDate);
      }
      return result;
    }
  };

  // node_modules/chrono-node/dist/esm/locales/en/parsers/ENMonthNameMiddleEndianParser.js
  var PATTERN2 = new RegExp(`(${matchAnyPattern(MONTH_DICTIONARY)})(?:-|/|\\s*,?\\s*)(${ORDINAL_NUMBER_PATTERN})(?!\\s*(?:am|pm))\\s*(?:(?:to|\\-)\\s*(${ORDINAL_NUMBER_PATTERN})\\s*)?(?:(?:-|/|\\s*,\\s*|\\s+)(${YEAR_PATTERN}))?(?=\\W|$)(?!\\:\\d)`, "i");
  var MONTH_NAME_GROUP2 = 1;
  var DATE_GROUP2 = 2;
  var DATE_TO_GROUP2 = 3;
  var YEAR_GROUP2 = 4;
  var ENMonthNameMiddleEndianParser = class extends AbstractParserWithWordBoundaryChecking {
    constructor(shouldSkipYearLikeDate) {
      super();
      __publicField(this, "shouldSkipYearLikeDate");
      this.shouldSkipYearLikeDate = shouldSkipYearLikeDate;
    }
    innerPattern() {
      return PATTERN2;
    }
    innerExtract(context, match) {
      const month = MONTH_DICTIONARY[match[MONTH_NAME_GROUP2].toLowerCase()];
      const day = parseOrdinalNumberPattern(match[DATE_GROUP2]);
      if (day > 31) {
        return null;
      }
      if (this.shouldSkipYearLikeDate) {
        if (!match[DATE_TO_GROUP2] && !match[YEAR_GROUP2] && match[DATE_GROUP2].match(/^2[0-5]$/)) {
          return null;
        }
      }
      const components = context.createParsingComponents({
        day,
        month
      }).addTag("parser/ENMonthNameMiddleEndianParser");
      if (match[YEAR_GROUP2]) {
        const year = parseYear(match[YEAR_GROUP2]);
        components.assign("year", year);
      } else {
        const year = findYearClosestToRef(context.refDate, day, month);
        components.imply("year", year);
      }
      if (!match[DATE_TO_GROUP2]) {
        return components;
      }
      const endDate = parseOrdinalNumberPattern(match[DATE_TO_GROUP2]);
      const result = context.createParsingResult(match.index, match[0]);
      result.start = components;
      result.end = components.clone();
      result.end.assign("day", endDate);
      return result;
    }
  };

  // node_modules/chrono-node/dist/esm/locales/en/parsers/ENMonthNameParser.js
  var PATTERN3 = new RegExp(`((?:in)\\s*)?(${matchAnyPattern(MONTH_DICTIONARY)})\\s*(?:(?:,|-|of)?\\s*(${YEAR_PATTERN})?)?(?=[^\\s\\w]|\\s+[^0-9]|\\s+$|$)`, "i");
  var PREFIX_GROUP = 1;
  var MONTH_NAME_GROUP3 = 2;
  var YEAR_GROUP3 = 3;
  var ENMonthNameParser = class extends AbstractParserWithWordBoundaryChecking {
    innerPattern() {
      return PATTERN3;
    }
    innerExtract(context, match) {
      const monthName = match[MONTH_NAME_GROUP3].toLowerCase();
      if (match[0].length <= 3 && !FULL_MONTH_NAME_DICTIONARY[monthName]) {
        return null;
      }
      const result = context.createParsingResult(match.index + (match[PREFIX_GROUP] || "").length, match.index + match[0].length);
      result.start.imply("day", 1);
      result.start.addTag("parser/ENMonthNameParser");
      const month = MONTH_DICTIONARY[monthName];
      result.start.assign("month", month);
      if (match[YEAR_GROUP3]) {
        const year = parseYear(match[YEAR_GROUP3]);
        result.start.assign("year", year);
      } else {
        const year = findYearClosestToRef(context.refDate, 1, month);
        result.start.imply("year", year);
      }
      return result;
    }
  };

  // node_modules/chrono-node/dist/esm/locales/en/parsers/ENYearMonthDayParser.js
  var PATTERN4 = new RegExp(`([0-9]{4})[-\\.\\/\\s](?:(${matchAnyPattern(MONTH_DICTIONARY)})|([0-9]{1,2}))[-\\.\\/\\s]([0-9]{1,2})(?=\\W|$)`, "i");
  var YEAR_NUMBER_GROUP = 1;
  var MONTH_NAME_GROUP4 = 2;
  var MONTH_NUMBER_GROUP = 3;
  var DATE_NUMBER_GROUP = 4;
  var ENYearMonthDayParser = class extends AbstractParserWithWordBoundaryChecking {
    constructor(strictMonthDateOrder) {
      super();
      __publicField(this, "strictMonthDateOrder");
      this.strictMonthDateOrder = strictMonthDateOrder;
    }
    innerPattern() {
      return PATTERN4;
    }
    innerExtract(context, match) {
      const year = parseInt(match[YEAR_NUMBER_GROUP]);
      let day = parseInt(match[DATE_NUMBER_GROUP]);
      let month = match[MONTH_NUMBER_GROUP] ? parseInt(match[MONTH_NUMBER_GROUP]) : MONTH_DICTIONARY[match[MONTH_NAME_GROUP4].toLowerCase()];
      if (month < 1 || month > 12) {
        if (this.strictMonthDateOrder) {
          return null;
        }
        if (day >= 1 && day <= 12) {
          [month, day] = [day, month];
        }
      }
      if (day < 1 || day > 31) {
        return null;
      }
      return {
        day,
        month,
        year
      };
    }
  };

  // node_modules/chrono-node/dist/esm/locales/en/parsers/ENSlashMonthFormatParser.js
  var PATTERN5 = new RegExp("([0-9]|0[1-9]|1[012])/([0-9]{4})", "i");
  var MONTH_GROUP = 1;
  var YEAR_GROUP4 = 2;
  var ENSlashMonthFormatParser = class extends AbstractParserWithWordBoundaryChecking {
    innerPattern() {
      return PATTERN5;
    }
    innerExtract(context, match) {
      const year = parseInt(match[YEAR_GROUP4]);
      const month = parseInt(match[MONTH_GROUP]);
      return context.createParsingComponents().imply("day", 1).assign("month", month).assign("year", year);
    }
  };

  // node_modules/chrono-node/dist/esm/common/parsers/AbstractTimeExpressionParser.js
  function primaryTimePattern(leftBoundary, primaryPrefix, primarySuffix, flags) {
    return new RegExp(`${leftBoundary}${primaryPrefix}(\\d{1,4})(?:(?:\\.|:|\uFF1A)(\\d{1,2})(?:(?::|\uFF1A)(\\d{2})(?:\\.(\\d{1,6}))?)?)?(?:\\s*(a\\.m\\.|p\\.m\\.|am?|pm?))?${primarySuffix}`, flags);
  }
  function followingTimePatten(followingPhase, followingSuffix) {
    return new RegExp(`^(${followingPhase})(\\d{1,4})(?:(?:\\.|\\:|\\\uFF1A)(\\d{1,2})(?:(?:\\.|\\:|\\\uFF1A)(\\d{1,2})(?:\\.(\\d{1,6}))?)?)?(?:\\s*(a\\.m\\.|p\\.m\\.|am?|pm?))?${followingSuffix}`, "i");
  }
  var HOUR_GROUP = 2;
  var MINUTE_GROUP = 3;
  var SECOND_GROUP = 4;
  var MILLI_SECOND_GROUP = 5;
  var AM_PM_HOUR_GROUP = 6;
  var AbstractTimeExpressionParser = class {
    constructor(strictMode = false) {
      __publicField(this, "strictMode");
      __publicField(this, "cachedPrimaryPrefix", null);
      __publicField(this, "cachedPrimarySuffix", null);
      __publicField(this, "cachedPrimaryTimePattern", null);
      __publicField(this, "cachedFollowingPhase", null);
      __publicField(this, "cachedFollowingSuffix", null);
      __publicField(this, "cachedFollowingTimePatten", null);
      this.strictMode = strictMode;
    }
    patternFlags() {
      return "i";
    }
    primaryPatternLeftBoundary() {
      return `(^|\\s|T|\\b)`;
    }
    primarySuffix() {
      return `(?!/)(?=\\W|$)`;
    }
    followingSuffix() {
      return `(?!/)(?=\\W|$)`;
    }
    pattern(context) {
      return this.getPrimaryTimePatternThroughCache();
    }
    extract(context, match) {
      const startComponents = this.extractPrimaryTimeComponents(context, match);
      if (!startComponents) {
        if (match[0].match(/^\d{4}/)) {
          match.index += 4;
          return null;
        }
        match.index += match[0].length;
        return null;
      }
      const index = match.index + match[1].length;
      const text = match[0].substring(match[1].length);
      const result = context.createParsingResult(index, text, startComponents);
      match.index += match[0].length;
      const remainingText = context.text.substring(match.index);
      const followingPattern = this.getFollowingTimePatternThroughCache();
      const followingMatch = followingPattern.exec(remainingText);
      if (text.match(/^\d{3,4}/) && followingMatch) {
        if (followingMatch[0].match(/^\s*([+-])\s*\d{2,4}$/)) {
          return null;
        }
        if (followingMatch[0].match(/^\s*([+-])\s*\d{2}\W\d{2}/)) {
          return null;
        }
      }
      if (!followingMatch || followingMatch[0].match(/^\s*([+-])\s*\d{3,4}$/)) {
        return this.checkAndReturnWithoutFollowingPattern(result);
      }
      result.end = this.extractFollowingTimeComponents(context, followingMatch, result);
      if (result.end) {
        result.text += followingMatch[0];
      }
      return this.checkAndReturnWithFollowingPattern(result);
    }
    extractPrimaryTimeComponents(context, match, strict2 = false) {
      const components = context.createParsingComponents();
      let minute = 0;
      let meridiem = null;
      let hour = parseInt(match[HOUR_GROUP]);
      if (hour > 100) {
        if (match[HOUR_GROUP].length == 4 && match[MINUTE_GROUP] == null && !match[AM_PM_HOUR_GROUP]) {
          return null;
        }
        if (this.strictMode || match[MINUTE_GROUP] != null) {
          return null;
        }
        minute = hour % 100;
        hour = Math.floor(hour / 100);
      }
      if (hour > 24) {
        return null;
      }
      if (match[MINUTE_GROUP] != null) {
        if (match[MINUTE_GROUP].length == 1 && !match[AM_PM_HOUR_GROUP]) {
          return null;
        }
        minute = parseInt(match[MINUTE_GROUP]);
      }
      if (minute >= 60) {
        return null;
      }
      if (hour > 12) {
        meridiem = Meridiem.PM;
      }
      if (match[AM_PM_HOUR_GROUP] != null) {
        if (hour > 12)
          return null;
        const ampm = match[AM_PM_HOUR_GROUP][0].toLowerCase();
        if (ampm == "a") {
          meridiem = Meridiem.AM;
          if (hour == 12) {
            hour = 0;
          }
        }
        if (ampm == "p") {
          meridiem = Meridiem.PM;
          if (hour != 12) {
            hour += 12;
          }
        }
      }
      components.assign("hour", hour);
      components.assign("minute", minute);
      if (meridiem !== null) {
        components.assign("meridiem", meridiem);
      } else {
        if (hour < 12) {
          components.imply("meridiem", Meridiem.AM);
        } else {
          components.imply("meridiem", Meridiem.PM);
        }
      }
      if (match[MILLI_SECOND_GROUP] != null) {
        const millisecond = parseInt(match[MILLI_SECOND_GROUP].substring(0, 3));
        if (millisecond >= 1e3)
          return null;
        components.assign("millisecond", millisecond);
      }
      if (match[SECOND_GROUP] != null) {
        const second = parseInt(match[SECOND_GROUP]);
        if (second >= 60)
          return null;
        components.assign("second", second);
      }
      return components;
    }
    extractFollowingTimeComponents(context, match, result) {
      const components = context.createParsingComponents();
      if (match[MILLI_SECOND_GROUP] != null) {
        const millisecond = parseInt(match[MILLI_SECOND_GROUP].substring(0, 3));
        if (millisecond >= 1e3)
          return null;
        components.assign("millisecond", millisecond);
      }
      if (match[SECOND_GROUP] != null) {
        const second = parseInt(match[SECOND_GROUP]);
        if (second >= 60)
          return null;
        components.assign("second", second);
      }
      let hour = parseInt(match[HOUR_GROUP]);
      let minute = 0;
      let meridiem = -1;
      if (match[MINUTE_GROUP] != null) {
        minute = parseInt(match[MINUTE_GROUP]);
      } else if (hour > 100) {
        minute = hour % 100;
        hour = Math.floor(hour / 100);
      }
      if (minute >= 60 || hour > 24) {
        return null;
      }
      if (hour >= 12) {
        meridiem = Meridiem.PM;
      }
      if (match[AM_PM_HOUR_GROUP] != null) {
        if (hour > 12) {
          return null;
        }
        const ampm = match[AM_PM_HOUR_GROUP][0].toLowerCase();
        if (ampm == "a") {
          meridiem = Meridiem.AM;
          if (hour == 12) {
            hour = 0;
            if (!components.isCertain("day")) {
              components.imply("day", components.get("day") + 1);
            }
          }
        }
        if (ampm == "p") {
          meridiem = Meridiem.PM;
          if (hour != 12)
            hour += 12;
        }
        if (!result.start.isCertain("meridiem")) {
          if (meridiem == Meridiem.AM) {
            result.start.imply("meridiem", Meridiem.AM);
            if (result.start.get("hour") == 12) {
              result.start.assign("hour", 0);
            }
          } else {
            result.start.imply("meridiem", Meridiem.PM);
            if (result.start.get("hour") != 12) {
              result.start.assign("hour", result.start.get("hour") + 12);
            }
          }
        }
      }
      components.assign("hour", hour);
      components.assign("minute", minute);
      if (meridiem >= 0) {
        components.assign("meridiem", meridiem);
      } else {
        const startAtPM = result.start.isCertain("meridiem") && result.start.get("hour") > 12;
        if (startAtPM) {
          if (result.start.get("hour") - 12 > hour) {
            components.imply("meridiem", Meridiem.AM);
          } else if (hour <= 12) {
            components.assign("hour", hour + 12);
            components.assign("meridiem", Meridiem.PM);
          }
        } else if (hour > 12) {
          components.imply("meridiem", Meridiem.PM);
        } else if (hour <= 12) {
          components.imply("meridiem", Meridiem.AM);
        }
      }
      if (components.date().getTime() < result.start.date().getTime()) {
        components.imply("day", components.get("day") + 1);
      }
      return components;
    }
    checkAndReturnWithoutFollowingPattern(result) {
      if (result.text.match(/^\d$/)) {
        return null;
      }
      if (result.text.match(/^\d\d\d+$/)) {
        return null;
      }
      if (result.text.match(/\d[apAP]$/)) {
        return null;
      }
      const endingWithNumbers = result.text.match(/[^\d:.](\d[\d.]+)$/);
      if (endingWithNumbers) {
        const endingNumbers = endingWithNumbers[1];
        if (this.strictMode) {
          return null;
        }
        if (endingNumbers.includes(".") && !endingNumbers.match(/\d(\.\d{2})+$/)) {
          return null;
        }
        const endingNumberVal = parseInt(endingNumbers);
        if (endingNumberVal > 24) {
          return null;
        }
      }
      return result;
    }
    checkAndReturnWithFollowingPattern(result) {
      if (result.text.match(/^\d+-\d+$/)) {
        return null;
      }
      const endingWithNumbers = result.text.match(/[^\d:.](\d[\d.]+)\s*-\s*(\d[\d.]+)$/);
      if (endingWithNumbers) {
        if (this.strictMode) {
          return null;
        }
        const startingNumbers = endingWithNumbers[1];
        const endingNumbers = endingWithNumbers[2];
        if (endingNumbers.includes(".") && !endingNumbers.match(/\d(\.\d{2})+$/)) {
          return null;
        }
        const endingNumberVal = parseInt(endingNumbers);
        const startingNumberVal = parseInt(startingNumbers);
        if (endingNumberVal > 24 || startingNumberVal > 24) {
          return null;
        }
      }
      return result;
    }
    getPrimaryTimePatternThroughCache() {
      const primaryPrefix = this.primaryPrefix();
      const primarySuffix = this.primarySuffix();
      if (this.cachedPrimaryPrefix === primaryPrefix && this.cachedPrimarySuffix === primarySuffix) {
        return this.cachedPrimaryTimePattern;
      }
      this.cachedPrimaryTimePattern = primaryTimePattern(this.primaryPatternLeftBoundary(), primaryPrefix, primarySuffix, this.patternFlags());
      this.cachedPrimaryPrefix = primaryPrefix;
      this.cachedPrimarySuffix = primarySuffix;
      return this.cachedPrimaryTimePattern;
    }
    getFollowingTimePatternThroughCache() {
      const followingPhase = this.followingPhase();
      const followingSuffix = this.followingSuffix();
      if (this.cachedFollowingPhase === followingPhase && this.cachedFollowingSuffix === followingSuffix) {
        return this.cachedFollowingTimePatten;
      }
      this.cachedFollowingTimePatten = followingTimePatten(followingPhase, followingSuffix);
      this.cachedFollowingPhase = followingPhase;
      this.cachedFollowingSuffix = followingSuffix;
      return this.cachedFollowingTimePatten;
    }
  };

  // node_modules/chrono-node/dist/esm/locales/en/parsers/ENTimeExpressionParser.js
  var ENTimeExpressionParser = class extends AbstractTimeExpressionParser {
    constructor(strictMode) {
      super(strictMode);
    }
    followingPhase() {
      return "\\s*(?:\\-|\\\u2013|\\~|\\\u301C|to|until|through|till|\\?)\\s*";
    }
    primaryPrefix() {
      return "(?:(?:at|from)\\s*)??";
    }
    primarySuffix() {
      return "(?:\\s*(?:o\\W*clock|at\\s*night|in\\s*the\\s*(?:morning|afternoon)))?(?!/)(?=\\W|$)";
    }
    extractPrimaryTimeComponents(context, match) {
      const components = super.extractPrimaryTimeComponents(context, match);
      if (!components) {
        return components;
      }
      if (match[0].endsWith("night")) {
        const hour = components.get("hour");
        if (hour >= 6 && hour < 12) {
          components.assign("hour", components.get("hour") + 12);
          components.assign("meridiem", Meridiem.PM);
        } else if (hour < 6) {
          components.assign("meridiem", Meridiem.AM);
        }
      }
      if (match[0].endsWith("afternoon")) {
        components.assign("meridiem", Meridiem.PM);
        const hour = components.get("hour");
        if (hour >= 0 && hour <= 6) {
          components.assign("hour", components.get("hour") + 12);
        }
      }
      if (match[0].endsWith("morning")) {
        components.assign("meridiem", Meridiem.AM);
        const hour = components.get("hour");
        if (hour < 12) {
          components.assign("hour", components.get("hour"));
        }
      }
      return components.addTag("parser/ENTimeExpressionParser");
    }
    extractFollowingTimeComponents(context, match, result) {
      const followingComponents = super.extractFollowingTimeComponents(context, match, result);
      if (followingComponents) {
        followingComponents.addTag("parser/ENTimeExpressionParser");
      }
      return followingComponents;
    }
  };

  // node_modules/chrono-node/dist/esm/locales/en/parsers/ENTimeUnitAgoFormatParser.js
  var PATTERN6 = new RegExp(`(${TIME_UNITS_PATTERN})\\s{0,5}(?:ago|before|earlier)(?=\\W|$)`, "i");
  var STRICT_PATTERN = new RegExp(`(${TIME_UNITS_NO_ABBR_PATTERN})\\s{0,5}(?:ago|before|earlier)(?=\\W|$)`, "i");
  var ENTimeUnitAgoFormatParser = class extends AbstractParserWithWordBoundaryChecking {
    constructor(strictMode) {
      super();
      __publicField(this, "strictMode");
      this.strictMode = strictMode;
    }
    innerPattern() {
      return this.strictMode ? STRICT_PATTERN : PATTERN6;
    }
    innerExtract(context, match) {
      const duration = parseDuration(match[1]);
      if (!duration) {
        return null;
      }
      return ParsingComponents.createRelativeFromReference(context.reference, reverseDuration(duration));
    }
  };

  // node_modules/chrono-node/dist/esm/locales/en/parsers/ENTimeUnitLaterFormatParser.js
  var PATTERN7 = new RegExp(`(${TIME_UNITS_PATTERN})\\s{0,5}(?:later|after|from now|henceforth|forward|out)(?=(?:\\W|$))`, "i");
  var STRICT_PATTERN2 = new RegExp(`(${TIME_UNITS_NO_ABBR_PATTERN})\\s{0,5}(later|after|from now)(?=\\W|$)`, "i");
  var GROUP_NUM_TIMEUNITS = 1;
  var ENTimeUnitLaterFormatParser = class extends AbstractParserWithWordBoundaryChecking {
    constructor(strictMode) {
      super();
      __publicField(this, "strictMode");
      this.strictMode = strictMode;
    }
    innerPattern() {
      return this.strictMode ? STRICT_PATTERN2 : PATTERN7;
    }
    innerExtract(context, match) {
      const timeUnits = parseDuration(match[GROUP_NUM_TIMEUNITS]);
      if (!timeUnits) {
        return null;
      }
      return ParsingComponents.createRelativeFromReference(context.reference, timeUnits);
    }
  };

  // node_modules/chrono-node/dist/esm/common/abstractRefiners.js
  var Filter = class {
    refine(context, results) {
      return results.filter((r) => this.isValid(context, r));
    }
  };
  var MergingRefiner = class {
    refine(context, results) {
      if (results.length < 2) {
        return results;
      }
      const mergedResults = [];
      let curResult = results[0];
      let nextResult = null;
      for (let i = 1; i < results.length; i++) {
        nextResult = results[i];
        const textBetween = context.text.substring(curResult.index + curResult.text.length, nextResult.index);
        if (!this.shouldMergeResults(textBetween, curResult, nextResult, context)) {
          mergedResults.push(curResult);
          curResult = nextResult;
        } else {
          const left = curResult;
          const right = nextResult;
          const mergedResult = this.mergeResults(textBetween, left, right, context);
          context.debug(() => {
            console.log(`${this.constructor.name} merged ${left} and ${right} into ${mergedResult}`);
          });
          curResult = mergedResult;
        }
      }
      if (curResult != null) {
        mergedResults.push(curResult);
      }
      return mergedResults;
    }
  };

  // node_modules/chrono-node/dist/esm/common/refiners/AbstractMergeDateRangeRefiner.js
  var AbstractMergeDateRangeRefiner = class extends MergingRefiner {
    shouldMergeResults(textBetween, currentResult, nextResult) {
      return !currentResult.end && !nextResult.end && textBetween.match(this.patternBetween()) != null;
    }
    mergeResults(textBetween, fromResult, toResult) {
      if (!fromResult.start.isOnlyWeekdayComponent() && !toResult.start.isOnlyWeekdayComponent()) {
        toResult.start.getCertainComponents().forEach((key) => {
          if (!fromResult.start.isCertain(key)) {
            fromResult.start.imply(key, toResult.start.get(key));
          }
        });
        fromResult.start.getCertainComponents().forEach((key) => {
          if (!toResult.start.isCertain(key)) {
            toResult.start.imply(key, fromResult.start.get(key));
          }
        });
      }
      if (fromResult.start.date() > toResult.start.date()) {
        let fromDate = fromResult.start.date();
        let toDate = toResult.start.date();
        if (toResult.start.isOnlyWeekdayComponent() && addDuration(toDate, { day: 7 }) > fromDate) {
          toDate = addDuration(toDate, { day: 7 });
          toResult.start.imply("day", toDate.getDate());
          toResult.start.imply("month", toDate.getMonth() + 1);
          toResult.start.imply("year", toDate.getFullYear());
        } else if (fromResult.start.isOnlyWeekdayComponent() && addDuration(fromDate, { day: -7 }) < toDate) {
          fromDate = addDuration(fromDate, { day: -7 });
          fromResult.start.imply("day", fromDate.getDate());
          fromResult.start.imply("month", fromDate.getMonth() + 1);
          fromResult.start.imply("year", fromDate.getFullYear());
        } else if (toResult.start.isDateWithUnknownYear() && addDuration(toDate, { year: 1 }) > fromDate) {
          toDate = addDuration(toDate, { year: 1 });
          toResult.start.imply("year", toDate.getFullYear());
        } else if (fromResult.start.isDateWithUnknownYear() && addDuration(fromDate, { year: -1 }) < toDate) {
          fromDate = addDuration(fromDate, { year: -1 });
          fromResult.start.imply("year", fromDate.getFullYear());
        } else {
          [toResult, fromResult] = [fromResult, toResult];
        }
      }
      const result = fromResult.clone();
      result.start = fromResult.start;
      result.end = toResult.start;
      result.index = Math.min(fromResult.index, toResult.index);
      if (fromResult.index < toResult.index) {
        result.text = fromResult.text + textBetween + toResult.text;
      } else {
        result.text = toResult.text + textBetween + fromResult.text;
      }
      return result;
    }
  };

  // node_modules/chrono-node/dist/esm/locales/en/refiners/ENMergeDateRangeRefiner.js
  var ENMergeDateRangeRefiner = class extends AbstractMergeDateRangeRefiner {
    patternBetween() {
      return /^\s*(to|-|–|until|through|till)\s*$/i;
    }
  };

  // node_modules/chrono-node/dist/esm/calculation/mergingCalculation.js
  function mergeDateTimeResult(dateResult, timeResult) {
    const result = dateResult.clone();
    const beginDate = dateResult.start;
    const beginTime = timeResult.start;
    result.start = mergeDateTimeComponent(beginDate, beginTime);
    if (dateResult.end != null || timeResult.end != null) {
      const endDate = dateResult.end == null ? dateResult.start : dateResult.end;
      const endTime = timeResult.end == null ? timeResult.start : timeResult.end;
      const endDateTime = mergeDateTimeComponent(endDate, endTime);
      if (dateResult.end == null && endDateTime.date().getTime() < result.start.date().getTime()) {
        const nextDay = new Date(endDateTime.date().getTime());
        nextDay.setDate(nextDay.getDate() + 1);
        if (endDateTime.isCertain("day")) {
          assignSimilarDate(endDateTime, nextDay);
        } else {
          implySimilarDate(endDateTime, nextDay);
        }
      }
      result.end = endDateTime;
    }
    return result;
  }
  function mergeDateTimeComponent(dateComponent, timeComponent) {
    const dateTimeComponent = dateComponent.clone();
    if (timeComponent.isCertain("hour")) {
      dateTimeComponent.assign("hour", timeComponent.get("hour"));
      dateTimeComponent.assign("minute", timeComponent.get("minute"));
      if (timeComponent.isCertain("second")) {
        dateTimeComponent.assign("second", timeComponent.get("second"));
        if (timeComponent.isCertain("millisecond")) {
          dateTimeComponent.assign("millisecond", timeComponent.get("millisecond"));
        } else {
          dateTimeComponent.imply("millisecond", timeComponent.get("millisecond"));
        }
      } else {
        dateTimeComponent.imply("second", timeComponent.get("second"));
        dateTimeComponent.imply("millisecond", timeComponent.get("millisecond"));
      }
    } else {
      dateTimeComponent.imply("hour", timeComponent.get("hour"));
      dateTimeComponent.imply("minute", timeComponent.get("minute"));
      dateTimeComponent.imply("second", timeComponent.get("second"));
      dateTimeComponent.imply("millisecond", timeComponent.get("millisecond"));
    }
    if (timeComponent.isCertain("timezoneOffset")) {
      dateTimeComponent.assign("timezoneOffset", timeComponent.get("timezoneOffset"));
    }
    const dateHasMeaningfulMeridiem = dateComponent.get("meridiem") != null && (dateComponent.isCertain("meridiem") || Array.from(dateComponent.tags()).some((t) => t.startsWith("casualReference/")));
    if (timeComponent.isCertain("meridiem")) {
      dateTimeComponent.assign("meridiem", timeComponent.get("meridiem"));
    } else if (timeComponent.get("meridiem") != null && !dateHasMeaningfulMeridiem) {
      dateTimeComponent.imply("meridiem", timeComponent.get("meridiem"));
    }
    if (dateTimeComponent.get("meridiem") == Meridiem.PM && dateTimeComponent.get("hour") < 12) {
      if (timeComponent.isCertain("hour")) {
        dateTimeComponent.assign("hour", dateTimeComponent.get("hour") + 12);
      } else {
        dateTimeComponent.imply("hour", dateTimeComponent.get("hour") + 12);
      }
    }
    dateTimeComponent.addTags(dateComponent.tags());
    dateTimeComponent.addTags(timeComponent.tags());
    return dateTimeComponent;
  }

  // node_modules/chrono-node/dist/esm/common/refiners/AbstractMergeDateTimeRefiner.js
  var AbstractMergeDateTimeRefiner = class extends MergingRefiner {
    shouldMergeResults(textBetween, currentResult, nextResult) {
      return (currentResult.start.isOnlyDate() && nextResult.start.isOnlyTime() || nextResult.start.isOnlyDate() && currentResult.start.isOnlyTime()) && textBetween.match(this.patternBetween()) != null;
    }
    mergeResults(textBetween, currentResult, nextResult) {
      const result = currentResult.start.isOnlyDate() ? mergeDateTimeResult(currentResult, nextResult) : mergeDateTimeResult(nextResult, currentResult);
      result.index = currentResult.index;
      result.text = currentResult.text + textBetween + nextResult.text;
      return result;
    }
  };

  // node_modules/chrono-node/dist/esm/locales/en/refiners/ENMergeDateTimeRefiner.js
  var ENMergeDateTimeRefiner = class extends AbstractMergeDateTimeRefiner {
    patternBetween() {
      return new RegExp("^\\s*(T|at|after|before|on|of|,|-|\\.|\u2219|:)?\\s*$");
    }
  };

  // node_modules/chrono-node/dist/esm/common/refiners/ExtractTimezoneAbbrRefiner.js
  var TIMEZONE_NAME_PATTERN = new RegExp("^\\s*,?\\s*\\(?([A-Z]{2,4})\\)?(?=\\W|$)", "i");
  var ExtractTimezoneAbbrRefiner = class {
    constructor(timezoneOverrides) {
      __publicField(this, "timezoneOverrides");
      this.timezoneOverrides = timezoneOverrides;
    }
    refine(context, results) {
      var _a;
      const timezoneOverrides = (_a = context.option.timezones) != null ? _a : {};
      results.forEach((result) => {
        var _a2, _b;
        const suffix = context.text.substring(result.index + result.text.length);
        const match = TIMEZONE_NAME_PATTERN.exec(suffix);
        if (!match) {
          return;
        }
        const timezoneAbbr = match[1].toUpperCase();
        const refDate = (_b = (_a2 = result.start.date()) != null ? _a2 : result.refDate) != null ? _b : /* @__PURE__ */ new Date();
        const tzOverrides = { ...this.timezoneOverrides, ...timezoneOverrides };
        const extractedTimezoneOffset = toTimezoneOffset(timezoneAbbr, refDate, tzOverrides);
        if (extractedTimezoneOffset == null) {
          return;
        }
        context.debug(() => {
          console.log(`Extracting timezone: '${timezoneAbbr}' into: ${extractedTimezoneOffset} for: ${result.start}`);
        });
        const currentTimezoneOffset = result.start.get("timezoneOffset");
        if (currentTimezoneOffset !== null && extractedTimezoneOffset != currentTimezoneOffset) {
          if (result.start.isCertain("timezoneOffset")) {
            return;
          }
          if (timezoneAbbr != match[1]) {
            return;
          }
        }
        if (result.start.isOnlyDate()) {
          if (timezoneAbbr != match[1]) {
            return;
          }
        }
        result.text += match[0];
        if (!result.start.isCertain("timezoneOffset")) {
          result.start.assign("timezoneOffset", extractedTimezoneOffset);
        }
        if (result.end != null && !result.end.isCertain("timezoneOffset")) {
          result.end.assign("timezoneOffset", extractedTimezoneOffset);
        }
      });
      return results;
    }
  };

  // node_modules/chrono-node/dist/esm/common/refiners/ExtractTimezoneOffsetRefiner.js
  var TIMEZONE_OFFSET_PATTERN = new RegExp("^\\s*(?:\\(?(?:GMT|UTC)\\s?)?([+-])(\\d{1,2})(?::?(\\d{2}))?\\)?", "i");
  var TIMEZONE_OFFSET_SIGN_GROUP = 1;
  var TIMEZONE_OFFSET_HOUR_OFFSET_GROUP = 2;
  var TIMEZONE_OFFSET_MINUTE_OFFSET_GROUP = 3;
  var ExtractTimezoneOffsetRefiner = class {
    refine(context, results) {
      results.forEach(function(result) {
        if (result.start.isCertain("timezoneOffset")) {
          return;
        }
        const suffix = context.text.substring(result.index + result.text.length);
        const match = TIMEZONE_OFFSET_PATTERN.exec(suffix);
        if (!match) {
          return;
        }
        context.debug(() => {
          console.log(`Extracting timezone: '${match[0]}' into : ${result}`);
        });
        const hourOffset = parseInt(match[TIMEZONE_OFFSET_HOUR_OFFSET_GROUP]);
        const minuteOffset = parseInt(match[TIMEZONE_OFFSET_MINUTE_OFFSET_GROUP] || "0");
        let timezoneOffset = hourOffset * 60 + minuteOffset;
        if (timezoneOffset > 14 * 60) {
          return;
        }
        if (match[TIMEZONE_OFFSET_SIGN_GROUP] === "-") {
          timezoneOffset = -timezoneOffset;
        }
        if (result.end != null) {
          result.end.assign("timezoneOffset", timezoneOffset);
        }
        result.start.assign("timezoneOffset", timezoneOffset);
        result.text += match[0];
      });
      return results;
    }
  };

  // node_modules/chrono-node/dist/esm/common/refiners/OverlapRemovalRefiner.js
  var OverlapRemovalRefiner = class {
    refine(context, results) {
      if (results.length < 2) {
        return results;
      }
      const filteredResults = [];
      let prevResult = results[0];
      for (let i = 1; i < results.length; i++) {
        const result = results[i];
        if (result.index >= prevResult.index + prevResult.text.length) {
          filteredResults.push(prevResult);
          prevResult = result;
          continue;
        }
        let kept = null;
        let removed = null;
        if (result.text.length > prevResult.text.length) {
          kept = result;
          removed = prevResult;
        } else {
          kept = prevResult;
          removed = result;
        }
        context.debug(() => {
          console.log(`${this.constructor.name} remove ${removed} by ${kept}`);
        });
        prevResult = kept;
      }
      if (prevResult != null) {
        filteredResults.push(prevResult);
      }
      return filteredResults;
    }
  };

  // node_modules/chrono-node/dist/esm/calculation/weekdays.js
  function createParsingComponentsAtWeekday(reference, weekday, modifier) {
    const refDate = reference.getDateWithAdjustedTimezone();
    const daysToWeekday = getDaysToWeekday(refDate, weekday, modifier);
    let components = new ParsingComponents(reference);
    components = components.addDurationAsImplied({ day: daysToWeekday });
    components.assign("weekday", weekday);
    return components;
  }
  function getDaysToWeekday(refDate, weekday, modifier) {
    const refWeekday = refDate.getDay();
    switch (modifier) {
      case "this":
        return getDaysForwardToWeekday(refDate, weekday);
      case "last":
        return getBackwardDaysToWeekday(refDate, weekday);
      case "next":
        if (refWeekday == Weekday.SUNDAY) {
          return weekday == Weekday.SUNDAY ? 7 : weekday;
        }
        if (refWeekday == Weekday.SATURDAY) {
          if (weekday == Weekday.SATURDAY)
            return 7;
          if (weekday == Weekday.SUNDAY)
            return 8;
          return 1 + weekday;
        }
        if (weekday < refWeekday && weekday != Weekday.SUNDAY) {
          return getDaysForwardToWeekday(refDate, weekday);
        } else {
          return getDaysForwardToWeekday(refDate, weekday) + 7;
        }
    }
    return getDaysToWeekdayClosest(refDate, weekday);
  }
  function getDaysToWeekdayClosest(refDate, weekday) {
    const backward = getBackwardDaysToWeekday(refDate, weekday);
    const forward = getDaysForwardToWeekday(refDate, weekday);
    return forward < -backward ? forward : backward;
  }
  function getDaysForwardToWeekday(refDate, weekday) {
    const refWeekday = refDate.getDay();
    let forwardCount = weekday - refWeekday;
    if (forwardCount < 0) {
      forwardCount += 7;
    }
    return forwardCount;
  }
  function getBackwardDaysToWeekday(refDate, weekday) {
    const refWeekday = refDate.getDay();
    let backwardCount = weekday - refWeekday;
    if (backwardCount >= 0) {
      backwardCount -= 7;
    }
    return backwardCount;
  }

  // node_modules/chrono-node/dist/esm/common/refiners/ForwardDateRefiner.js
  var ForwardDateRefiner = class {
    refine(context, results) {
      if (!context.option.forwardDate) {
        return results;
      }
      results.forEach((result) => {
        let refDate = context.reference.getDateWithAdjustedTimezone();
        if (result.start.isOnlyTime() && context.reference.instant > result.start.date()) {
          const refDate2 = context.reference.getDateWithAdjustedTimezone();
          const refFollowingDay = new Date(refDate2);
          refFollowingDay.setDate(refFollowingDay.getDate() + 1);
          implySimilarDate(result.start, refFollowingDay);
          context.debug(() => {
            console.log(`${this.constructor.name} adjusted ${result} time from the ref date (${refDate2}) to the following day (${refFollowingDay})`);
          });
          if (result.end && result.end.isOnlyTime()) {
            implySimilarDate(result.end, refFollowingDay);
            if (result.start.date() > result.end.date()) {
              refFollowingDay.setDate(refFollowingDay.getDate() + 1);
              implySimilarDate(result.end, refFollowingDay);
            }
          }
        }
        if (result.start.isOnlyWeekdayComponent() && refDate > result.start.date()) {
          let daysToAdd = getDaysForwardToWeekday(refDate, result.start.get("weekday")) || 7;
          const forwardedWeekday = addDuration(refDate, { day: daysToAdd });
          implySimilarDate(result.start, forwardedWeekday);
          context.debug(() => {
            console.log(`${this.constructor.name} adjusted ${result} weekday (${result.start})`);
          });
          if (result.end && result.start.date() > result.end.date()) {
            let daysToAdd2 = getDaysForwardToWeekday(refDate, result.start.get("weekday")) || 7;
            const forwardedWeekday2 = addDuration(refDate, { day: daysToAdd2 });
            implySimilarDate(result.end, forwardedWeekday2);
            context.debug(() => {
              console.log(`${this.constructor.name} adjusted ${result} weekday (${result.end})`);
            });
          }
        }
        if (result.start.isDateWithUnknownYear() && refDate > result.start.date()) {
          for (let i = 0; i < 3 && refDate > result.start.date(); i++) {
            result.start.imply("year", result.start.get("year") + 1);
            context.debug(() => {
              console.log(`${this.constructor.name} adjusted ${result} year (${result.start})`);
            });
            if (result.end && !result.end.isCertain("year")) {
              result.end.imply("year", result.end.get("year") + 1);
              context.debug(() => {
                console.log(`${this.constructor.name} adjusted ${result} month (${result.start})`);
              });
            }
          }
        }
      });
      return results;
    }
  };

  // node_modules/chrono-node/dist/esm/common/refiners/UnlikelyFormatFilter.js
  var UnlikelyFormatFilter = class extends Filter {
    constructor(strictMode) {
      super();
      __publicField(this, "strictMode");
      this.strictMode = strictMode;
    }
    isValid(context, result) {
      if (result.text.replace(" ", "").match(/^\d*(\.\d*)?$/)) {
        context.debug(() => {
          console.log(`Removing unlikely result '${result.text}'`);
        });
        return false;
      }
      if (!result.start.isValidDate()) {
        context.debug(() => {
          console.log(`Removing invalid result: ${result} (${result.start})`);
        });
        return false;
      }
      if (result.end && !result.end.isValidDate()) {
        context.debug(() => {
          console.log(`Removing invalid result: ${result} (${result.end})`);
        });
        return false;
      }
      if (this.strictMode) {
        return this.isStrictModeValid(context, result);
      }
      return true;
    }
    isStrictModeValid(context, result) {
      if (result.start.isOnlyWeekdayComponent()) {
        context.debug(() => {
          console.log(`(Strict) Removing weekday only component: ${result} (${result.end})`);
        });
        return false;
      }
      return true;
    }
  };

  // node_modules/chrono-node/dist/esm/common/parsers/ISOFormatParser.js
  var PATTERN8 = new RegExp("([0-9]{4})\\-([0-9]{1,2})\\-([0-9]{1,2})(?:T([0-9]{1,2}):([0-9]{1,2})(?::([0-9]{1,2})(?:\\.(\\d{1,4}))?)?(Z|([+-]\\d{2}):?(\\d{2})?)?)?(?=\\W|$)", "i");
  var YEAR_NUMBER_GROUP2 = 1;
  var MONTH_NUMBER_GROUP2 = 2;
  var DATE_NUMBER_GROUP2 = 3;
  var HOUR_NUMBER_GROUP = 4;
  var MINUTE_NUMBER_GROUP = 5;
  var SECOND_NUMBER_GROUP = 6;
  var MILLISECOND_NUMBER_GROUP = 7;
  var TZD_GROUP = 8;
  var TZD_HOUR_OFFSET_GROUP = 9;
  var TZD_MINUTE_OFFSET_GROUP = 10;
  var ISOFormatParser = class extends AbstractParserWithWordBoundaryChecking {
    innerPattern() {
      return PATTERN8;
    }
    innerExtract(context, match) {
      const components = context.createParsingComponents({
        "year": parseInt(match[YEAR_NUMBER_GROUP2]),
        "month": parseInt(match[MONTH_NUMBER_GROUP2]),
        "day": parseInt(match[DATE_NUMBER_GROUP2])
      });
      if (match[HOUR_NUMBER_GROUP] != null) {
        components.assign("hour", parseInt(match[HOUR_NUMBER_GROUP]));
        components.assign("minute", parseInt(match[MINUTE_NUMBER_GROUP]));
        if (match[SECOND_NUMBER_GROUP] != null) {
          components.assign("second", parseInt(match[SECOND_NUMBER_GROUP]));
        }
        if (match[MILLISECOND_NUMBER_GROUP] != null) {
          components.assign("millisecond", parseInt(match[MILLISECOND_NUMBER_GROUP]));
        }
        if (match[TZD_GROUP] != null) {
          let offset = 0;
          if (match[TZD_HOUR_OFFSET_GROUP]) {
            const hourOffset = parseInt(match[TZD_HOUR_OFFSET_GROUP]);
            let minuteOffset = 0;
            if (match[TZD_MINUTE_OFFSET_GROUP] != null) {
              minuteOffset = parseInt(match[TZD_MINUTE_OFFSET_GROUP]);
            }
            offset = hourOffset * 60;
            if (offset < 0) {
              offset -= minuteOffset;
            } else {
              offset += minuteOffset;
            }
          }
          components.assign("timezoneOffset", offset);
        }
      }
      return components.addTag("parser/ISOFormatParser");
    }
  };

  // node_modules/chrono-node/dist/esm/common/refiners/MergeWeekdayComponentRefiner.js
  var MergeWeekdayComponentRefiner = class extends MergingRefiner {
    mergeResults(textBetween, currentResult, nextResult) {
      const newResult = nextResult.clone();
      newResult.index = currentResult.index;
      newResult.text = currentResult.text + textBetween + newResult.text;
      newResult.start.assign("weekday", currentResult.start.get("weekday"));
      if (newResult.end) {
        newResult.end.assign("weekday", currentResult.start.get("weekday"));
      }
      return newResult;
    }
    shouldMergeResults(textBetween, currentResult, nextResult) {
      const weekdayThenNormalDate = currentResult.start.isOnlyWeekdayComponent() && !currentResult.start.isCertain("hour") && nextResult.start.isCertain("day");
      return weekdayThenNormalDate && textBetween.match(/^,?\s*$/) != null;
    }
  };

  // node_modules/chrono-node/dist/esm/configurations.js
  function includeCommonConfiguration(configuration2, strictMode = false) {
    configuration2.parsers.unshift(new ISOFormatParser());
    configuration2.refiners.unshift(new MergeWeekdayComponentRefiner());
    configuration2.refiners.unshift(new ExtractTimezoneOffsetRefiner());
    configuration2.refiners.unshift(new OverlapRemovalRefiner());
    configuration2.refiners.push(new ExtractTimezoneAbbrRefiner());
    configuration2.refiners.push(new OverlapRemovalRefiner());
    configuration2.refiners.push(new ForwardDateRefiner());
    configuration2.refiners.push(new UnlikelyFormatFilter(strictMode));
    return configuration2;
  }

  // node_modules/chrono-node/dist/esm/common/casualReferences.js
  function now(reference) {
    const targetDate = reference.getDateWithAdjustedTimezone();
    const component = new ParsingComponents(reference, {});
    assignSimilarDate(component, targetDate);
    assignSimilarTime(component, targetDate);
    component.assign("timezoneOffset", reference.getTimezoneOffset());
    component.addTag("casualReference/now");
    return component;
  }
  function today(reference) {
    const targetDate = reference.getDateWithAdjustedTimezone();
    const component = new ParsingComponents(reference, {});
    assignSimilarDate(component, targetDate);
    implySimilarTime(component, targetDate);
    component.delete("meridiem");
    component.addTag("casualReference/today");
    return component;
  }
  function yesterday(reference) {
    return theDayBefore(reference, 1).addTag("casualReference/yesterday");
  }
  function tomorrow(reference) {
    return theDayAfter(reference, 1).addTag("casualReference/tomorrow");
  }
  function theDayBefore(reference, numDay) {
    return theDayAfter(reference, -numDay);
  }
  function theDayAfter(reference, nDays) {
    const targetDate = reference.getDateWithAdjustedTimezone();
    const component = new ParsingComponents(reference, {});
    const newDate = new Date(targetDate.getTime());
    newDate.setDate(newDate.getDate() + nDays);
    assignSimilarDate(component, newDate);
    implySimilarTime(component, newDate);
    component.delete("meridiem");
    return component;
  }
  function tonight(reference, implyHour = 22) {
    const targetDate = reference.getDateWithAdjustedTimezone();
    const component = new ParsingComponents(reference, {});
    assignSimilarDate(component, targetDate);
    component.imply("hour", implyHour);
    component.imply("meridiem", Meridiem.PM);
    component.addTag("casualReference/tonight");
    return component;
  }
  function evening(reference, implyHour = 20) {
    const component = new ParsingComponents(reference, {});
    component.imply("meridiem", Meridiem.PM);
    component.imply("hour", implyHour);
    component.addTag("casualReference/evening");
    return component;
  }
  function midnight(reference) {
    const component = new ParsingComponents(reference, {});
    if (reference.getDateWithAdjustedTimezone().getHours() > 2) {
      component.addDurationAsImplied({ day: 1 });
    }
    component.assign("hour", 0);
    component.imply("minute", 0);
    component.imply("second", 0);
    component.imply("millisecond", 0);
    component.addTag("casualReference/midnight");
    return component;
  }
  function morning(reference, implyHour = 6) {
    const component = new ParsingComponents(reference, {});
    component.imply("meridiem", Meridiem.AM);
    component.imply("hour", implyHour);
    component.imply("minute", 0);
    component.imply("second", 0);
    component.imply("millisecond", 0);
    component.addTag("casualReference/morning");
    return component;
  }
  function afternoon(reference, implyHour = 15) {
    const component = new ParsingComponents(reference, {});
    component.imply("meridiem", Meridiem.PM);
    component.imply("hour", implyHour);
    component.imply("minute", 0);
    component.imply("second", 0);
    component.imply("millisecond", 0);
    component.addTag("casualReference/afternoon");
    return component;
  }
  function noon(reference) {
    const component = new ParsingComponents(reference, {});
    component.imply("meridiem", Meridiem.AM);
    component.assign("hour", 12);
    component.imply("minute", 0);
    component.imply("second", 0);
    component.imply("millisecond", 0);
    component.addTag("casualReference/noon");
    return component;
  }

  // node_modules/chrono-node/dist/esm/locales/en/parsers/ENCasualDateParser.js
  var PATTERN9 = /(now|today|tonight|tomorrow|overmorrow|tmr|tmrw|yesterday|last\s*night)(?=\W|$)/i;
  var ENCasualDateParser = class extends AbstractParserWithWordBoundaryChecking {
    innerPattern(context) {
      return PATTERN9;
    }
    innerExtract(context, match) {
      let targetDate = context.refDate;
      const lowerText = match[0].toLowerCase();
      let component = context.createParsingComponents();
      switch (lowerText) {
        case "now":
          component = now(context.reference);
          break;
        case "today":
          component = today(context.reference);
          break;
        case "yesterday":
          component = yesterday(context.reference);
          break;
        case "tomorrow":
        case "tmr":
        case "tmrw":
          component = tomorrow(context.reference);
          break;
        case "tonight":
          component = tonight(context.reference);
          break;
        case "overmorrow":
          component = theDayAfter(context.reference, 2);
          break;
        default:
          if (lowerText.match(/last\s*night/)) {
            if (targetDate.getHours() > 6) {
              const previousDay = new Date(targetDate.getTime());
              previousDay.setDate(previousDay.getDate() - 1);
              targetDate = previousDay;
            }
            assignSimilarDate(component, targetDate);
            component.imply("hour", 0);
          }
          break;
      }
      component.addTag("parser/ENCasualDateParser");
      return component;
    }
  };

  // node_modules/chrono-node/dist/esm/locales/en/parsers/ENCasualTimeParser.js
  var PATTERN10 = /(?:this)?\s{0,3}(morning|afternoon|evening|night|midnight|midday|noon)(?=\W|$)/i;
  var ENCasualTimeParser = class extends AbstractParserWithWordBoundaryChecking {
    innerPattern() {
      return PATTERN10;
    }
    innerExtract(context, match) {
      let component = null;
      switch (match[1].toLowerCase()) {
        case "afternoon":
          component = afternoon(context.reference);
          break;
        case "evening":
        case "night":
          component = evening(context.reference);
          break;
        case "midnight":
          component = midnight(context.reference);
          break;
        case "morning":
          component = morning(context.reference);
          break;
        case "noon":
        case "midday":
          component = noon(context.reference);
          break;
      }
      if (component) {
        component.addTag("parser/ENCasualTimeParser");
      }
      return component;
    }
  };

  // node_modules/chrono-node/dist/esm/locales/en/parsers/ENWeekdayParser.js
  var PATTERN11 = new RegExp(`(?:(?:\\,|\\(|\\\uFF08)\\s*)?(?:on\\s*?)?(?:(this|last|past|next)\\s*)?(${matchAnyPattern(WEEKDAY_DICTIONARY)}|weekend|weekday)(?:\\s*(?:\\,|\\)|\\\uFF09))?(?:\\s*(?:of\\s*)?(this|last|past|next)\\s*week)?(?=\\W|$)`, "i");
  var PREFIX_GROUP2 = 1;
  var WEEKDAY_GROUP = 2;
  var POSTFIX_GROUP = 3;
  var ENWeekdayParser = class extends AbstractParserWithWordBoundaryChecking {
    innerPattern() {
      return PATTERN11;
    }
    innerExtract(context, match) {
      const prefix = match[PREFIX_GROUP2];
      const postfix = match[POSTFIX_GROUP];
      let modifierWord = prefix || postfix;
      modifierWord = modifierWord || "";
      modifierWord = modifierWord.toLowerCase();
      let modifier = null;
      if (modifierWord == "last" || modifierWord == "past") {
        modifier = "last";
      } else if (modifierWord == "next") {
        modifier = "next";
      } else if (modifierWord == "this") {
        modifier = "this";
      }
      const weekday_word = match[WEEKDAY_GROUP].toLowerCase();
      let weekday;
      if (WEEKDAY_DICTIONARY[weekday_word] !== void 0) {
        weekday = WEEKDAY_DICTIONARY[weekday_word];
      } else if (weekday_word == "weekend") {
        weekday = modifier == "last" ? Weekday.SUNDAY : Weekday.SATURDAY;
      } else if (weekday_word == "weekday") {
        const refWeekday = context.reference.getDateWithAdjustedTimezone().getDay();
        if (refWeekday == Weekday.SUNDAY || refWeekday == Weekday.SATURDAY) {
          weekday = modifier == "last" ? Weekday.FRIDAY : Weekday.MONDAY;
        } else {
          weekday = refWeekday - 1;
          weekday = modifier == "last" ? weekday - 1 : weekday + 1;
          weekday = weekday % 5 + 1;
        }
      } else {
        return null;
      }
      return createParsingComponentsAtWeekday(context.reference, weekday, modifier);
    }
  };

  // node_modules/chrono-node/dist/esm/locales/en/parsers/ENRelativeDateFormatParser.js
  var PATTERN12 = new RegExp(`(this|last|past|next|after\\s*this)\\s*(${matchAnyPattern(TIME_UNIT_DICTIONARY)})(?=\\s*)(?=\\W|$)`, "i");
  var MODIFIER_WORD_GROUP = 1;
  var RELATIVE_WORD_GROUP = 2;
  var ENRelativeDateFormatParser = class extends AbstractParserWithWordBoundaryChecking {
    innerPattern() {
      return PATTERN12;
    }
    innerExtract(context, match) {
      const modifier = match[MODIFIER_WORD_GROUP].toLowerCase();
      const unitWord = match[RELATIVE_WORD_GROUP].toLowerCase();
      const timeunit = TIME_UNIT_DICTIONARY[unitWord];
      if (modifier == "next" || modifier.startsWith("after")) {
        const timeUnits = {};
        timeUnits[timeunit] = 1;
        return ParsingComponents.createRelativeFromReference(context.reference, timeUnits);
      }
      if (modifier == "last" || modifier == "past") {
        const timeUnits = {};
        timeUnits[timeunit] = -1;
        return ParsingComponents.createRelativeFromReference(context.reference, timeUnits);
      }
      const components = context.createParsingComponents();
      let date = new Date(context.reference.instant.getTime());
      if (unitWord.match(/week/i)) {
        date.setDate(date.getDate() - date.getDay());
        components.imply("day", date.getDate());
        components.imply("month", date.getMonth() + 1);
        components.imply("year", date.getFullYear());
      } else if (unitWord.match(/month/i)) {
        date.setDate(1);
        components.imply("day", date.getDate());
        components.assign("year", date.getFullYear());
        components.assign("month", date.getMonth() + 1);
      } else if (unitWord.match(/year/i)) {
        date.setDate(1);
        date.setMonth(0);
        components.imply("day", date.getDate());
        components.imply("month", date.getMonth() + 1);
        components.assign("year", date.getFullYear());
      }
      return components;
    }
  };

  // node_modules/chrono-node/dist/esm/common/parsers/SlashDateFormatParser.js
  var PATTERN13 = new RegExp("([^\\d]|^)([0-3]{0,1}[0-9]{1})[\\/\\.\\-]([0-3]{0,1}[0-9]{1})(?:[\\/\\.\\-]([0-9]{4}|[0-9]{2}))?(\\W|$)", "i");
  var OPENING_GROUP = 1;
  var ENDING_GROUP = 5;
  var FIRST_NUMBERS_GROUP = 2;
  var SECOND_NUMBERS_GROUP = 3;
  var YEAR_GROUP5 = 4;
  var SlashDateFormatParser = class {
    constructor(littleEndian) {
      __publicField(this, "groupNumberMonth");
      __publicField(this, "groupNumberDay");
      this.groupNumberMonth = littleEndian ? SECOND_NUMBERS_GROUP : FIRST_NUMBERS_GROUP;
      this.groupNumberDay = littleEndian ? FIRST_NUMBERS_GROUP : SECOND_NUMBERS_GROUP;
    }
    pattern() {
      return PATTERN13;
    }
    extract(context, match) {
      const index = match.index + match[OPENING_GROUP].length;
      const indexEnd = match.index + match[0].length - match[ENDING_GROUP].length;
      if (index > 0) {
        const textBefore = context.text.substring(0, index);
        if (textBefore.match("\\d/?$")) {
          return;
        }
      }
      if (indexEnd < context.text.length) {
        const textAfter = context.text.substring(indexEnd);
        if (textAfter.match("^/?\\d")) {
          return;
        }
      }
      const text = context.text.substring(index, indexEnd);
      if (text.match(/^\d\.\d$/) || text.match(/^\d\.\d{1,2}\.\d{1,2}\s*$/)) {
        return;
      }
      if (!match[YEAR_GROUP5] && text.indexOf("/") < 0) {
        return;
      }
      const result = context.createParsingResult(index, text);
      let month = parseInt(match[this.groupNumberMonth]);
      let day = parseInt(match[this.groupNumberDay]);
      if (month < 1 || month > 12) {
        if (month > 12) {
          if (day >= 1 && day <= 12 && month <= 31) {
            [day, month] = [month, day];
          } else {
            return null;
          }
        }
      }
      if (day < 1 || day > 31) {
        return null;
      }
      result.start.assign("day", day);
      result.start.assign("month", month);
      if (match[YEAR_GROUP5]) {
        const rawYearNumber = parseInt(match[YEAR_GROUP5]);
        const year = findMostLikelyADYear(rawYearNumber);
        result.start.assign("year", year);
      } else {
        const year = findYearClosestToRef(context.refDate, day, month);
        result.start.imply("year", year);
      }
      return result.addTag("parser/SlashDateFormatParser");
    }
  };

  // node_modules/chrono-node/dist/esm/locales/en/parsers/ENTimeUnitCasualRelativeFormatParser.js
  var PATTERN14 = new RegExp(`(this|last|past|next|after|\\+|-)\\s*(${TIME_UNITS_PATTERN})(?=\\W|$)`, "i");
  var PATTERN_NO_ABBR = new RegExp(`(this|last|past|next|after|\\+|-)\\s*(${TIME_UNITS_NO_ABBR_PATTERN})(?=\\W|$)`, "i");
  var ENTimeUnitCasualRelativeFormatParser = class extends AbstractParserWithWordBoundaryChecking {
    constructor(allowAbbreviations = true) {
      super();
      __publicField(this, "allowAbbreviations");
      this.allowAbbreviations = allowAbbreviations;
    }
    innerPattern() {
      return this.allowAbbreviations ? PATTERN14 : PATTERN_NO_ABBR;
    }
    innerExtract(context, match) {
      const prefix = match[1].toLowerCase();
      let duration = parseDuration(match[2]);
      if (!duration) {
        return null;
      }
      switch (prefix) {
        case "last":
        case "past":
        case "-":
          duration = reverseDuration(duration);
          break;
      }
      return ParsingComponents.createRelativeFromReference(context.reference, duration);
    }
  };

  // node_modules/chrono-node/dist/esm/locales/en/refiners/ENMergeRelativeAfterDateRefiner.js
  function IsPositiveFollowingReference(result) {
    return result.text.match(/^[+-]/i) != null;
  }
  function IsNegativeFollowingReference(result) {
    return result.text.match(/^-/i) != null;
  }
  var ENMergeRelativeAfterDateRefiner = class extends MergingRefiner {
    shouldMergeResults(textBetween, currentResult, nextResult) {
      if (!textBetween.match(/^\s*$/i)) {
        return false;
      }
      return IsPositiveFollowingReference(nextResult) || IsNegativeFollowingReference(nextResult);
    }
    mergeResults(textBetween, currentResult, nextResult, context) {
      let timeUnits = parseDuration(nextResult.text);
      if (IsNegativeFollowingReference(nextResult)) {
        timeUnits = reverseDuration(timeUnits);
      }
      const components = ParsingComponents.createRelativeFromReference(ReferenceWithTimezone.fromDate(currentResult.start.date()), timeUnits);
      return new ParsingResult(currentResult.reference, currentResult.index, `${currentResult.text}${textBetween}${nextResult.text}`, components);
    }
  };

  // node_modules/chrono-node/dist/esm/locales/en/refiners/ENMergeRelativeFollowByDateRefiner.js
  function hasImpliedEarlierReferenceDate(result) {
    return result.text.match(/\s+(before|from)$/i) != null;
  }
  function hasImpliedLaterReferenceDate(result) {
    return result.text.match(/\s+(after|since)$/i) != null;
  }
  var ENMergeRelativeFollowByDateRefiner = class extends MergingRefiner {
    patternBetween() {
      return /^\s*$/i;
    }
    shouldMergeResults(textBetween, currentResult, nextResult) {
      if (!textBetween.match(this.patternBetween())) {
        return false;
      }
      if (!hasImpliedEarlierReferenceDate(currentResult) && !hasImpliedLaterReferenceDate(currentResult)) {
        return false;
      }
      return !!nextResult.start.get("day") && !!nextResult.start.get("month") && !!nextResult.start.get("year");
    }
    mergeResults(textBetween, currentResult, nextResult) {
      let duration = parseDuration(currentResult.text);
      if (hasImpliedEarlierReferenceDate(currentResult)) {
        duration = reverseDuration(duration);
      }
      const components = ParsingComponents.createRelativeFromReference(ReferenceWithTimezone.fromDate(nextResult.start.date()), duration);
      return new ParsingResult(nextResult.reference, currentResult.index, `${currentResult.text}${textBetween}${nextResult.text}`, components);
    }
  };

  // node_modules/chrono-node/dist/esm/locales/en/refiners/ENExtractYearSuffixRefiner.js
  var YEAR_SUFFIX_PATTERN = new RegExp(`^\\s*(${YEAR_PATTERN})`, "i");
  var YEAR_GROUP6 = 1;
  var ENExtractYearSuffixRefiner = class {
    refine(context, results) {
      results.forEach(function(result) {
        if (!result.start.isDateWithUnknownYear()) {
          return;
        }
        const suffix = context.text.substring(result.index + result.text.length);
        const match = YEAR_SUFFIX_PATTERN.exec(suffix);
        if (!match) {
          return;
        }
        if (match[0].trim().length <= 3) {
          return;
        }
        context.debug(() => {
          console.log(`Extracting year: '${match[0]}' into : ${result}`);
        });
        const year = parseYear(match[YEAR_GROUP6]);
        if (result.end != null) {
          result.end.assign("year", year);
        }
        result.start.assign("year", year);
        result.text += match[0];
      });
      return results;
    }
  };

  // node_modules/chrono-node/dist/esm/locales/en/refiners/ENUnlikelyFormatFilter.js
  var ENUnlikelyFormatFilter = class extends Filter {
    constructor() {
      super();
    }
    isValid(context, result) {
      const text = result.text.trim();
      if (text === context.text.trim()) {
        return true;
      }
      if (text.toLowerCase() === "may") {
        const textBefore = context.text.substring(0, result.index).trim();
        if (!textBefore.match(/\b(in)$/i)) {
          context.debug(() => {
            console.log(`Removing unlikely result: ${result}`);
          });
          return false;
        }
      }
      if (text.toLowerCase().endsWith("the second")) {
        const textAfter = context.text.substring(result.index + result.text.length).trim();
        if (textAfter.length > 0) {
          context.debug(() => {
            console.log(`Removing unlikely result: ${result}`);
          });
        }
        return false;
      }
      return true;
    }
  };

  // node_modules/chrono-node/dist/esm/locales/en/configuration.js
  var ENDefaultConfiguration = class {
    createCasualConfiguration(littleEndian = false) {
      const option = this.createConfiguration(false, littleEndian);
      option.parsers.push(new ENCasualDateParser());
      option.parsers.push(new ENCasualTimeParser());
      option.parsers.push(new ENMonthNameParser());
      option.parsers.push(new ENRelativeDateFormatParser());
      option.parsers.push(new ENTimeUnitCasualRelativeFormatParser());
      option.refiners.push(new ENUnlikelyFormatFilter());
      return option;
    }
    createConfiguration(strictMode = true, littleEndian = false) {
      const options = includeCommonConfiguration({
        parsers: [
          new SlashDateFormatParser(littleEndian),
          new ENTimeUnitWithinFormatParser(strictMode),
          new ENMonthNameLittleEndianParser(),
          new ENMonthNameMiddleEndianParser(littleEndian),
          new ENWeekdayParser(),
          new ENSlashMonthFormatParser(),
          new ENTimeExpressionParser(strictMode),
          new ENTimeUnitAgoFormatParser(strictMode),
          new ENTimeUnitLaterFormatParser(strictMode)
        ],
        refiners: [new ENMergeDateTimeRefiner()]
      }, strictMode);
      options.parsers.unshift(new ENYearMonthDayParser(strictMode));
      options.refiners.unshift(new ENMergeRelativeFollowByDateRefiner());
      options.refiners.unshift(new ENMergeRelativeAfterDateRefiner());
      options.refiners.unshift(new OverlapRemovalRefiner());
      options.refiners.push(new ENMergeDateTimeRefiner());
      options.refiners.push(new ENExtractYearSuffixRefiner());
      options.refiners.push(new ENMergeDateRangeRefiner());
      return options;
    }
  };

  // node_modules/chrono-node/dist/esm/chrono.js
  var Chrono = class _Chrono {
    constructor(configuration2) {
      __publicField(this, "parsers");
      __publicField(this, "refiners");
      __publicField(this, "defaultConfig", new ENDefaultConfiguration());
      configuration2 = configuration2 || this.defaultConfig.createCasualConfiguration();
      this.parsers = [...configuration2.parsers];
      this.refiners = [...configuration2.refiners];
    }
    clone() {
      return new _Chrono({
        parsers: [...this.parsers],
        refiners: [...this.refiners]
      });
    }
    parseDate(text, referenceDate, option) {
      const results = this.parse(text, referenceDate, option);
      return results.length > 0 ? results[0].start.date() : null;
    }
    parse(text, referenceDate, option) {
      const context = new ParsingContext(text, referenceDate, option);
      let results = [];
      this.parsers.forEach((parser) => {
        const parsedResults = _Chrono.executeParser(context, parser);
        results = results.concat(parsedResults);
      });
      results.sort((a, b) => {
        return a.index - b.index;
      });
      this.refiners.forEach(function(refiner) {
        results = refiner.refine(context, results);
      });
      return results;
    }
    static executeParser(context, parser) {
      const results = [];
      const pattern = parser.pattern(context);
      const originalText = context.text;
      let remainingText = context.text;
      let match = pattern.exec(remainingText);
      while (match) {
        const index = match.index + originalText.length - remainingText.length;
        match.index = index;
        const result = parser.extract(context, match);
        if (!result) {
          remainingText = originalText.substring(match.index + 1);
          match = pattern.exec(remainingText);
          continue;
        }
        let parsedResult = null;
        if (result instanceof ParsingResult) {
          parsedResult = result;
        } else if (result instanceof ParsingComponents) {
          parsedResult = context.createParsingResult(match.index, match[0]);
          parsedResult.start = result;
        } else {
          parsedResult = context.createParsingResult(match.index, match[0], result);
        }
        const parsedIndex = parsedResult.index;
        const parsedText = parsedResult.text;
        context.debug(() => console.log(`${parser.constructor.name} extracted (at index=${parsedIndex}) '${parsedText}'`));
        results.push(parsedResult);
        remainingText = originalText.substring(parsedIndex + parsedText.length);
        match = pattern.exec(remainingText);
      }
      return results;
    }
  };
  var ParsingContext = class {
    constructor(text, refDate, option) {
      __publicField(this, "text");
      __publicField(this, "option");
      __publicField(this, "reference");
      __publicField(this, "refDate");
      this.text = text;
      this.option = option != null ? option : {};
      this.reference = ReferenceWithTimezone.fromInput(refDate, this.option.timezones);
      this.refDate = this.reference.instant;
    }
    createParsingComponents(components) {
      if (components instanceof ParsingComponents) {
        return components;
      }
      return new ParsingComponents(this.reference, components);
    }
    createParsingResult(index, textOrEndIndex, startComponents, endComponents) {
      const text = typeof textOrEndIndex === "string" ? textOrEndIndex : this.text.substring(index, textOrEndIndex);
      const start = startComponents ? this.createParsingComponents(startComponents) : null;
      const end = endComponents ? this.createParsingComponents(endComponents) : null;
      return new ParsingResult(this.reference, index, text, start, end);
    }
    debug(block) {
      if (this.option.debug) {
        if (this.option.debug instanceof Function) {
          this.option.debug(block);
        } else {
          const handler = this.option.debug;
          handler.debug(block);
        }
      }
    }
  };

  // node_modules/chrono-node/dist/esm/locales/en/index.js
  var configuration = new ENDefaultConfiguration();
  var casual = new Chrono(configuration.createCasualConfiguration(false));
  var strict = new Chrono(configuration.createConfiguration(true, false));
  var GB = new Chrono(configuration.createCasualConfiguration(true));

  // node_modules/chrono-node/dist/esm/index.js
  var casual2 = casual;
  function parse(text, ref, option) {
    return casual2.parse(text, ref, option);
  }

  // src/i18n/keywords.js
  var INVITE_KEYWORDS = {
    // English
    en: [
      "invite",
      "invited",
      "inviting",
      "invitation",
      "rsvp",
      "save the date",
      "join us",
      "join me",
      "party",
      "celebration",
      "celebrate",
      "get-together",
      "gathering",
      "birthday",
      "anniversary",
      "wedding",
      "reception",
      "engagement",
      "housewarming",
      "dinner",
      "lunch",
      "brunch",
      "potluck",
      "meetup",
      "meet up",
      "hangout",
      "function",
      "event",
      "ceremony",
      "farewell",
      "reunion",
      "see you there",
      "are you coming"
    ],
    // Hinglish / romanized Hindi & common Indian-English event words
    hinglish: [
      "nimantran",
      "aamantran",
      "amantran",
      "shaadi",
      "shadi",
      "vivah",
      "sagai",
      "sangeet",
      "mehndi",
      "mehendi",
      "haldi",
      "roka",
      "tilak",
      "reception",
      "janmdin",
      "janamdin",
      "birthday",
      "salgirah",
      "griha pravesh",
      "grah pravesh",
      "pooja",
      "puja",
      "havan",
      "satsang",
      "bhandara",
      "kirtan",
      "jagran",
      "dawat",
      "daawat",
      "samaroh",
      "utsav",
      "function",
      "aana hai",
      "aaiye",
      "aap aamantrit",
      "padhaar",
      "padharein",
      "zaroor aana",
      "jaroor aana"
    ],
    // Hindi (Devanagari)
    hi: [
      "\u0928\u093F\u092E\u0902\u0924\u094D\u0930\u0923",
      "\u0906\u092E\u0902\u0924\u094D\u0930\u0923",
      "\u0906\u092E\u0902\u0924\u094D\u0930\u093F\u0924",
      "\u0928\u094D\u092F\u094B\u0924\u093E",
      "\u0936\u093E\u0926\u0940",
      "\u0935\u093F\u0935\u093E\u0939",
      "\u0938\u0917\u093E\u0908",
      "\u0938\u0902\u0917\u0940\u0924",
      "\u092E\u0947\u0939\u0902\u0926\u0940",
      "\u0939\u0932\u094D\u0926\u0940",
      "\u0930\u094B\u0915\u093E",
      "\u0924\u093F\u0932\u0915",
      "\u091C\u0928\u094D\u092E\u0926\u093F\u0928",
      "\u0938\u093E\u0932\u0917\u093F\u0930\u0939",
      "\u0917\u0943\u0939 \u092A\u094D\u0930\u0935\u0947\u0936",
      "\u0917\u0943\u0939\u092A\u094D\u0930\u0935\u0947\u0936",
      "\u092A\u0942\u091C\u093E",
      "\u0939\u0935\u0928",
      "\u0938\u0924\u094D\u0938\u0902\u0917",
      "\u092D\u0902\u0921\u093E\u0930\u093E",
      "\u0915\u0940\u0930\u094D\u0924\u0928",
      "\u0926\u093E\u0935\u0924",
      "\u0938\u092E\u093E\u0930\u094B\u0939",
      "\u0909\u0924\u094D\u0938\u0935",
      "\u092A\u0927\u093E\u0930\u0947\u0902",
      "\u092A\u0927\u093E\u0930\u093F\u090F",
      "\u0905\u0935\u0936\u094D\u092F \u0906\u090F\u0902",
      "\u091C\u093C\u0930\u0942\u0930 \u0906\u0928\u093E",
      "\u0938\u094D\u0935\u093E\u0917\u0924",
      "\u0906\u092F\u094B\u091C\u0928",
      "\u091C\u0936\u094D\u0928",
      "\u0935\u093F\u0935\u093E\u0939 \u0938\u092E\u093E\u0930\u094B\u0939"
    ],
    // Marathi
    mr: ["\u0932\u0917\u094D\u0928", "\u0935\u093F\u0935\u093E\u0939", "\u0906\u092E\u0902\u0924\u094D\u0930\u0923", "\u0928\u093F\u092E\u0902\u0924\u094D\u0930\u0923", "\u0935\u093E\u0922\u0926\u093F\u0935\u0938", "\u0938\u0924\u094D\u092F\u0928\u093E\u0930\u093E\u092F\u0923", "\u0938\u092E\u093E\u0930\u0902\u092D", "\u0938\u094D\u0935\u093E\u0917\u0924"],
    // Bengali
    bn: ["\u09A8\u09BF\u09AE\u09A8\u09CD\u09A4\u09CD\u09B0\u09A3", "\u0986\u09AE\u09A8\u09CD\u09A4\u09CD\u09B0\u09A3", "\u09AC\u09BF\u09AF\u09BC\u09C7", "\u09AC\u09BF\u09AC\u09BE\u09B9", "\u099C\u09A8\u09CD\u09AE\u09A6\u09BF\u09A8", "\u0985\u09A8\u09C1\u09B7\u09CD\u09A0\u09BE\u09A8", "\u09AA\u09C2\u099C\u09BE", "\u09A8\u09C7\u09AE\u09A8\u09CD\u09A4\u09A8\u09CD\u09A8"],
    // Gujarati
    gu: ["\u0A86\u0AAE\u0A82\u0AA4\u0ACD\u0AB0\u0AA3", "\u0AA8\u0ABF\u0AAE\u0A82\u0AA4\u0ACD\u0AB0\u0AA3", "\u0AB2\u0A97\u0ACD\u0AA8", "\u0A9C\u0AA8\u0ACD\u0AAE\u0AA6\u0ABF\u0AB5\u0AB8", "\u0A95\u0A82\u0A95\u0ACB\u0AA4\u0ACD\u0AB0\u0AC0", "\u0AB8\u0AAE\u0ABE\u0AB0\u0A82\u0AAD", "\u0AAA\u0ACD\u0AB0\u0AB8\u0A82\u0A97"],
    // Tamil
    ta: ["\u0B85\u0BB4\u0BC8\u0BAA\u0BCD\u0BAA\u0BC1", "\u0BA4\u0BBF\u0BB0\u0BC1\u0BAE\u0BA3\u0BAE\u0BCD", "\u0BAA\u0BBF\u0BB1\u0BA8\u0BCD\u0BA4\u0BA8\u0BBE\u0BB3\u0BCD", "\u0BB5\u0BBF\u0BB4\u0BBE", "\u0BB5\u0BB0\u0BB5\u0BC7\u0BB1\u0BCD\u0BAA\u0BC1", "\u0BA8\u0BBF\u0B95\u0BB4\u0BCD\u0B9A\u0BCD\u0B9A\u0BBF"],
    // Telugu
    te: ["\u0C06\u0C39\u0C4D\u0C35\u0C3E\u0C28\u0C02", "\u0C2A\u0C46\u0C33\u0C4D\u0C32\u0C3F", "\u0C35\u0C3F\u0C35\u0C3E\u0C39\u0C02", "\u0C2A\u0C41\u0C1F\u0C4D\u0C1F\u0C3F\u0C28\u0C30\u0C4B\u0C1C\u0C41", "\u0C35\u0C47\u0C21\u0C41\u0C15", "\u0C15\u0C3E\u0C30\u0C4D\u0C2F\u0C15\u0C4D\u0C30\u0C2E\u0C02"],
    // Kannada
    kn: ["\u0C86\u0CB9\u0CCD\u0CB5\u0CBE\u0CA8", "\u0CAE\u0CA6\u0CC1\u0CB5\u0CC6", "\u0CB9\u0CC1\u0C9F\u0CCD\u0C9F\u0CC1\u0CB9\u0CAC\u0CCD\u0CAC", "\u0CB8\u0CAE\u0CBE\u0CB0\u0C82\u0CAD", "\u0C95\u0CBE\u0CB0\u0CCD\u0CAF\u0C95\u0CCD\u0CB0\u0CAE"],
    // Malayalam
    ml: ["\u0D15\u0D4D\u0D37\u0D23\u0D02", "\u0D35\u0D3F\u0D35\u0D3E\u0D39\u0D02", "\u0D15\u0D32\u0D4D\u0D2F\u0D3E\u0D23\u0D02", "\u0D2A\u0D3F\u0D31\u0D28\u0D4D\u0D28\u0D3E\u0D7E", "\u0D1A\u0D1F\u0D19\u0D4D\u0D19\u0D4D", "\u0D2A\u0D30\u0D3F\u0D2A\u0D3E\u0D1F\u0D3F"],
    // Punjabi (Gurmukhi)
    pa: ["\u0A38\u0A71\u0A26\u0A3E", "\u0A35\u0A3F\u0A06\u0A39", "\u0A1C\u0A28\u0A2E\u0A26\u0A3F\u0A28", "\u0A38\u0A2E\u0A3E\u0A17\u0A2E", "\u0A05\u0A28\u0A70\u0A26 \u0A15\u0A3E\u0A30\u0A1C", "\u0A2A\u0A4D\u0A30\u0A4B\u0A17\u0A30\u0A3E\u0A2E"]
  };
  var ALL_KEYWORDS = Object.values(INVITE_KEYWORDS).flat();
  var FIELD_LABELS = {
    location: [
      "location",
      "venue",
      "address",
      "where",
      "place",
      "jagah",
      "sthal",
      "sthan",
      "pata",
      "pataa",
      // hinglish
      "\u0938\u094D\u0925\u093E\u0928",
      "\u0938\u094D\u0925\u0932",
      "\u092A\u0924\u093E",
      "\u091C\u0917\u0939",
      "\u0915\u0939\u093E\u0901",
      "\u0915\u0939\u093E\u0902",
      // hindi
      "\u0920\u093F\u0915\u093E\u0923",
      "\u0938\u094D\u0925\u0933",
      // marathi
      "\u09A0\u09BF\u0995\u09BE\u09A8\u09BE",
      "\u09B8\u09CD\u09A5\u09BE\u09A8",
      // bengali
      "\u0AB8\u0ACD\u0AA5\u0AB3",
      "\u0AB8\u0AB0\u0AA8\u0ABE\u0AAE\u0AC1\u0A82",
      // gujarati
      "\u0B87\u0B9F\u0BAE\u0BCD",
      "\u0BAE\u0BC1\u0B95\u0BB5\u0BB0\u0BBF",
      // tamil
      "\u0C38\u0C4D\u0C25\u0C32\u0C02",
      "\u0C1A\u0C3F\u0C30\u0C41\u0C28\u0C3E\u0C2E\u0C3E",
      // telugu
      "\u0CB8\u0CCD\u0CA5\u0CB3",
      "\u0CB5\u0CBF\u0CB3\u0CBE\u0CB8",
      // kannada
      "\u0D38\u0D4D\u0D25\u0D32\u0D02",
      "\u0D35\u0D3F\u0D32\u0D3E\u0D38\u0D02",
      // malayalam
      "\u0A25\u0A3E\u0A02",
      "\u0A2A\u0A24\u0A3E"
      // punjabi
    ],
    host: [
      "host",
      "hosted by",
      "from",
      "by",
      "mezban",
      "meziban",
      "ki or se",
      "ki taraf se",
      // hinglish
      "\u092E\u0947\u091C\u093C\u092C\u093E\u0928",
      "\u092E\u0947\u091C\u092C\u093E\u0928",
      "\u0915\u0940 \u0913\u0930 \u0938\u0947",
      "\u0915\u0940 \u0924\u0930\u092B \u0938\u0947",
      "\u0926\u094D\u0935\u093E\u0930\u093E"
      // hindi
    ],
    title: [
      "title",
      "event",
      "occasion",
      "avsar",
      "samaroh",
      "karyakram",
      // hinglish
      "\u0905\u0935\u0938\u0930",
      "\u0938\u092E\u093E\u0930\u094B\u0939",
      "\u0915\u093E\u0930\u094D\u092F\u0915\u094D\u0930\u092E",
      "\u0906\u092F\u094B\u091C\u0928"
      // hindi
    ]
  };

  // src/i18n/numerals.js
  var DIGIT_MAPS = [
    // Devanagari (Hindi/Marathi)  ० १ २ ...
    ["\u0966\u0967\u0968\u0969\u096A\u096B\u096C\u096D\u096E\u096F", "0123456789"],
    // Bengali / Assamese
    ["\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF", "0123456789"],
    // Gujarati
    ["\u0AE6\u0AE7\u0AE8\u0AE9\u0AEA\u0AEB\u0AEC\u0AED\u0AEE\u0AEF", "0123456789"],
    // Gurmukhi (Punjabi)
    ["\u0A66\u0A67\u0A68\u0A69\u0A6A\u0A6B\u0A6C\u0A6D\u0A6E\u0A6F", "0123456789"],
    // Tamil
    ["\u0BE6\u0BE7\u0BE8\u0BE9\u0BEA\u0BEB\u0BEC\u0BED\u0BEE\u0BEF", "0123456789"],
    // Telugu
    ["\u0C66\u0C67\u0C68\u0C69\u0C6A\u0C6B\u0C6C\u0C6D\u0C6E\u0C6F", "0123456789"],
    // Kannada
    ["\u0CE6\u0CE7\u0CE8\u0CE9\u0CEA\u0CEB\u0CEC\u0CED\u0CEE\u0CEF", "0123456789"],
    // Malayalam
    ["\u0D66\u0D67\u0D68\u0D69\u0D6A\u0D6B\u0D6C\u0D6D\u0D6E\u0D6F", "0123456789"],
    // Odia
    ["\u0B66\u0B67\u0B68\u0B69\u0B6A\u0B6B\u0B6C\u0B6D\u0B6E\u0B6F", "0123456789"]
  ];
  var lookup = /* @__PURE__ */ new Map();
  for (const [from, to] of DIGIT_MAPS) {
    for (let i = 0; i < from.length; i++) lookup.set(from[i], to[i]);
  }
  function normalizeNumerals(text) {
    var _a;
    if (!text) return text;
    let out = "";
    for (const ch of text) out += (_a = lookup.get(ch)) != null ? _a : ch;
    return out;
  }

  // src/i18n/temporal.js
  var PERIODS = {
    // am
    "subah": "am",
    "savere": "am",
    "savera": "am",
    "pratah": "am",
    "morning": "am",
    "\u0938\u0941\u092C\u0939": "am",
    "\u0938\u0935\u0947\u0930\u0947": "am",
    "\u0938\u0935\u0947\u0930\u093E": "am",
    "\u092A\u094D\u0930\u093E\u0924\u0903": "am",
    "\u092A\u094D\u0930\u093E\u0924": "am",
    "\u092D\u094B\u0930": "am",
    // pm (afternoon / evening / night)
    "dopahar": "pm",
    "dupahar": "pm",
    "afternoon": "pm",
    "\u0926\u094B\u092A\u0939\u0930": "pm",
    "shaam": "pm",
    "sham": "pm",
    "evening": "pm",
    "\u0936\u093E\u092E": "pm",
    "\u0938\u0902\u0927\u094D\u092F\u093E": "pm",
    "raat": "pm",
    "ratri": "pm",
    "night": "pm",
    "\u0930\u093E\u0924": "pm",
    "\u0930\u093E\u0924\u094D\u0930\u093F": "pm"
  };
  var PERIOD_ALT = Object.keys(PERIODS).sort((a, b) => b.length - a.length).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
  var BAJE = "(?:baje|\u092C\u091C\u0947|bje|vaaje|\u0935\u093E\u091C\u0947)";
  var PHRASES = [
    // [regex, replacement]
    [/\bagl[ei]\s+haft[ae]\b/gi, "next week"],
    [/\bis\s+haft[ae]\b/gi, "this week"],
    [/\bagl[ei]\s+mahin[ae]\b/gi, "next month"],
    [/\bis\s+mahin[ae]\b/gi, "this month"],
    [/\bagl[ei]\s+saal\b/gi, "next year"],
    [/अगल[ेी]\s*सप्ताह/g, "next week"],
    [/इस\s*सप्ताह/g, "this week"],
    [/अगल[ेी]\s*हफ्त[ेा]/g, "next week"],
    [/इस\s*हफ्त[ेा]/g, "this week"],
    [/अगल[ेी]\s*महीन[ेा]/g, "next month"],
    [/इस\s*महीन[ेा]/g, "this month"]
  ];
  var WORDS = [
    // relative days
    ["aaj", "today"],
    ["aj", "today"],
    ["\u0906\u091C", "today"],
    ["kal", "tomorrow"],
    ["\u0915\u0932", "tomorrow"],
    ["parson", "in 2 days"],
    ["parso", "in 2 days"],
    ["\u092A\u0930\u0938\u094B\u0902", "in 2 days"],
    ["\u092A\u0930\u0938\u094B", "in 2 days"],
    ["narson", "in 3 days"],
    ["\u0928\u0930\u0938\u094B\u0902", "in 3 days"],
    // weekdays
    ["somvar", "Monday"],
    ["somwar", "Monday"],
    ["\u0938\u094B\u092E\u0935\u093E\u0930", "Monday"],
    ["mangalvar", "Tuesday"],
    ["mangalwar", "Tuesday"],
    ["\u092E\u0902\u0917\u0932\u0935\u093E\u0930", "Tuesday"],
    ["budhvar", "Wednesday"],
    ["budhwar", "Wednesday"],
    ["\u092C\u0941\u0927\u0935\u093E\u0930", "Wednesday"],
    ["guruvar", "Thursday"],
    ["guruwar", "Thursday"],
    ["brihaspativar", "Thursday"],
    ["\u0917\u0941\u0930\u0941\u0935\u093E\u0930", "Thursday"],
    ["\u092C\u0943\u0939\u0938\u094D\u092A\u0924\u093F\u0935\u093E\u0930", "Thursday"],
    ["shukravar", "Friday"],
    ["shukrawar", "Friday"],
    ["\u0936\u0941\u0915\u094D\u0930\u0935\u093E\u0930", "Friday"],
    ["shanivar", "Saturday"],
    ["shaniwar", "Saturday"],
    ["\u0936\u0928\u093F\u0935\u093E\u0930", "Saturday"],
    ["ravivar", "Sunday"],
    ["raviwar", "Sunday"],
    ["itvar", "Sunday"],
    ["itwar", "Sunday"],
    ["\u0930\u0935\u093F\u0935\u093E\u0930", "Sunday"],
    ["\u0907\u0924\u0935\u093E\u0930", "Sunday"],
    // months (Hindi)
    ["\u091C\u0928\u0935\u0930\u0940", "January"],
    ["\u092B\u0930\u0935\u0930\u0940", "February"],
    ["\u092B\u093C\u0930\u0935\u0930\u0940", "February"],
    ["\u092E\u093E\u0930\u094D\u091A", "March"],
    ["\u0905\u092A\u094D\u0930\u0948\u0932", "April"],
    ["\u092E\u0908", "May"],
    ["\u091C\u0942\u0928", "June"],
    ["\u091C\u0941\u0932\u093E\u0908", "July"],
    ["\u0905\u0917\u0938\u094D\u0924", "August"],
    ["\u0938\u093F\u0924\u0902\u092C\u0930", "September"],
    ["\u0938\u093F\u0924\u092E\u094D\u092C\u0930", "September"],
    ["\u0905\u0915\u094D\u091F\u0942\u092C\u0930", "October"],
    ["\u0905\u0915\u094D\u0924\u0942\u092C\u0930", "October"],
    ["\u0928\u0935\u0902\u092C\u0930", "November"],
    ["\u0928\u0935\u092E\u094D\u092C\u0930", "November"],
    ["\u0926\u093F\u0938\u0902\u092C\u0930", "December"],
    ["\u0926\u093F\u0938\u092E\u094D\u092C\u0930", "December"]
  ];
  function isLatin(s) {
    return /^[a-z0-9 ]+$/i.test(s);
  }
  function escapeRe(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  function applyWords(text) {
    let t = text;
    for (const [from, to] of WORDS) {
      if (isLatin(from)) {
        t = t.replace(new RegExp(`\\b${escapeRe(from)}\\b`, "gi"), to);
      } else {
        t = t.split(from).join(to);
      }
    }
    return t;
  }
  function foldClockTimes(text) {
    let t = text;
    t = t.replace(
      new RegExp(`(${PERIOD_ALT})\\s*(\\d{1,2})(:\\d{2})?\\s*${BAJE}?`, "gi"),
      (_m, period, h, min) => `${h}${min || ""}${PERIODS[period.toLowerCase()] || ""}`
    );
    t = t.replace(
      new RegExp(`(\\d{1,2})(:\\d{2})?\\s*${BAJE}\\s*(${PERIOD_ALT})?`, "gi"),
      (_m, h, min, period) => `${h}${min || ""}${period ? PERIODS[period.toLowerCase()] || "" : ""}`
    );
    return t;
  }
  function normalizeForParsing(text) {
    if (!text) return { text: "", hadRegionalScript: false };
    const hadRegionalScript = /[ऀ-෿]/.test(text);
    let t = normalizeNumerals(text);
    t = foldClockTimes(t);
    for (const [re, rep] of PHRASES) t = t.replace(re, rep);
    t = applyWords(t);
    t = t.replace(
      /\b(next|this)\s+week\s+(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/gi,
      "$1 $2"
    );
    t = t.replace(/\bbaje\b/gi, " ").replace(/बजे/g, " ").replace(/\bko\b/gi, " ").replace(/\s*को\s*/g, " ");
    t = t.replace(/\s{2,}/g, " ").trim();
    return { text: t, hadRegionalScript };
  }

  // src/invite/detector.js
  var TIME_HINT = /\b(\d{1,2}\s?(?:am|pm)|\d{1,2}:\d{2}|noon|midnight|tonight|tomorrow|this (?:weekend|sat|sun)|next (?:week|month|sat|sun))\b/i;
  var LOCATION_HINT = /\b(road|rd|street|st|avenue|ave|lane|ln|block|sector|floor|apartment|apt|hall|hotel|cafe|restaurant|marg|nagar|colony|society|gali|chowk|mandir|temple)\b/i;
  var NATIVE_LOCATION_HINT = /(रोड|मार्ग|नगर|कॉलोनी|सोसायटी|गली|चौक|मंदिर|हॉल|होटल|पता|स्थान)/;
  var MAPS_LINK = /maps\.(app\.)?goo\.gl|google\.com\/maps/i;
  function detectInvite(text) {
    if (!text || typeof text !== "string") {
      return { isInvite: false, score: 0, signals: [] };
    }
    const lower = text.toLowerCase();
    const signals = [];
    let score = 0;
    const matched = ALL_KEYWORDS.filter((k) => {
      const kl = k.toLowerCase();
      return lower.includes(kl) || text.includes(k);
    });
    if (matched.length) {
      score += Math.min(matched.length, 3);
      signals.push(`keywords: ${matched.slice(0, 5).join(", ")}`);
    }
    const { text: normalized } = normalizeForParsing(text);
    const dates = parse(normalized, /* @__PURE__ */ new Date(), { forwardDate: true });
    if (dates.length) {
      score += 2;
      signals.push(`date/time reference: "${dates[0].text}"`);
    }
    if (TIME_HINT.test(normalized)) {
      score += 1;
      signals.push("time-of-day hint");
    }
    if (LOCATION_HINT.test(text) || NATIVE_LOCATION_HINT.test(text) || MAPS_LINK.test(text)) {
      score += 1;
      signals.push("location hint");
    }
    return { isInvite: score >= 3, score, signals };
  }

  // src/web/config.browser.js
  var config = {
    google: {
      // Overwritten at runtime by the app with the device timezone.
      timezone: typeof Intl !== "undefined" && Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
      calendarId: "primary"
    },
    location: {
      // The offline app never calls Google Places; vague locations are turned into
      // a plain Maps search link on the device instead.
      mode: "manual",
      placesApiKey: "",
      defaultRegion: "",
      defaultLocation: ""
    },
    reminders: [24 * 60, 4 * 60]
    // 1 day + 4 hours before
  };

  // src/invite/location.js
  var VAGUE_PATTERNS = [
    /\b(?:at|@)\s+[A-Z][a-z]+['’]s\s+(?:place|home|house|pad|apartment|flat)\b/,
    // "at Priya's place"
    /\bmy\s+(?:place|home|house)\b/i,
    /\bour\s+(?:place|home|house)\b/i,
    /\b(?:his|her|their)\s+(?:place|home|house)\b/i,
    /\bthe\s+usual\s+(?:spot|place)\b/i
  ];
  var MAPS_LINK2 = /(https?:\/\/(?:maps\.(?:app\.)?goo\.gl|goo\.gl\/maps|maps\.google\.[a-z.]+|(?:www\.)?google\.[a-z.]+\/maps|g\.co\/[^\s]+|g\.page\/[^\s]+)[^\s]*)/i;
  var ANY_URL = /(https?:\/\/[^\s]+)/i;
  function mapsSearchLink(text) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(text)}`;
  }
  var CONCRETE_PATTERNS = [
    MAPS_LINK2,
    /\b\d{1,4}\s+[A-Za-z][\w.\s]*\b(?:road|rd|street|st|avenue|ave|lane|ln|drive|dr|marg)\b/i,
    /\b(?:hotel|cafe|restaurant|club|hall|banquet|resort|stadium|auditorium|mall|park)\s+[A-Z][\w.&'\s-]{2,}/,
    /\b(?:sector|block|plot|floor)\s+[\w-]+/i,
    // 6-digit Indian PIN code — a strong signal of a real postal address.
    /\b\d{6}\b/,
    // Common Indian locality / address words (Bangalore-style "Cross"/"Main" too).
    /\b(?:nagar|colony|society|layout|circle|extension|enclave|vihar|puram|chowk|cross|cross\s*road|main\s*road|marg)\b/i
  ];
  function classifyLocation(raw) {
    const text = (raw || "").trim();
    if (!text) {
      return { raw: "", status: "missing", value: "", mapsLink: null, needsUserInput: true };
    }
    const linkMatch = text.match(MAPS_LINK2);
    if (linkMatch) {
      return { raw: text, status: "concrete", value: text, mapsLink: linkMatch[1], needsUserInput: false };
    }
    const urlMatch = text.match(ANY_URL);
    if (urlMatch) {
      return { raw: text, status: "concrete", value: text, mapsLink: urlMatch[1], needsUserInput: false };
    }
    if (VAGUE_PATTERNS.some((re) => re.test(text))) {
      return { raw: text, status: "vague", value: text, mapsLink: null, needsUserInput: true };
    }
    if (CONCRETE_PATTERNS.some((re) => re.test(text))) {
      return { raw: text, status: "concrete", value: text, mapsLink: null, needsUserInput: false };
    }
    return { raw: text, status: "vague", value: text, mapsLink: null, needsUserInput: true };
  }

  // src/invite/parser.js
  var DEFAULT_DURATION_MIN = 120;
  function labelRegex(labels) {
    const alt = labels.sort((a, b) => b.length - a.length).map((l) => l.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
    return new RegExp(`(?:${alt})\\s*[:\\-\u2013]\\s*(.+)`, "i");
  }
  var LOC_LABEL = labelRegex(FIELD_LABELS.location);
  var HOST_LABEL = labelRegex(FIELD_LABELS.host);
  var TITLE_LABEL = labelRegex(FIELD_LABELS.title);
  var MAPS_LINK3 = /(https?:\/\/(?:maps\.(?:app\.)?goo\.gl|goo\.gl\/maps|maps\.google\.[a-z.]+|(?:www\.)?google\.[a-z.]+\/maps|g\.co\/[^\s]+|g\.page\/[^\s]+)[^\s]*)/i;
  var ANY_URL2 = /(https?:\/\/[^\s]+)/i;
  function extractLocationText(text) {
    const labeled = text.match(LOC_LABEL);
    if (labeled) {
      let v = labeled[1].split("\n")[0];
      v = v.split(/[!?।]/)[0];
      v = v.replace(/\s*\b(?:rsvp|please rsvp|kindly rsvp|zaroor aana|jaroor aana|zaroor aaiye|aap aamantrit|padhar\w*)\b.*$/i, "");
      return v.trim().replace(/[.,;।]\s*$/, "");
    }
    const mapsLink = text.match(MAPS_LINK3);
    if (mapsLink) return mapsLink[1];
    const anyUrl = text.match(ANY_URL2);
    if (anyUrl) return anyUrl[1];
    const atPhrase = text.match(/\b(?:at|@)\s+([A-Z][\w.&'’\s-]{2,60}?)(?:[.,!\n]|$)/);
    if (atPhrase) return atPhrase[1].trim();
    return "";
  }
  function extractHost(text) {
    const labeled = text.match(HOST_LABEL);
    return labeled ? labeled[1].split("\n")[0].trim().replace(/[.,;]\s*$/, "") : "";
  }
  function extractTitle(text) {
    const labeled = text.match(TITLE_LABEL);
    if (labeled) return labeled[1].split("\n")[0].trim();
    const firstClause = text.split(/[।\n!?]|\.\s/).map((s) => s.trim()).find(Boolean) || "";
    if (firstClause && firstClause.length <= 80) return firstClause;
    return firstClause.slice(0, 80) || "Untitled event";
  }
  function parseInvite(text, { source = "manual", chatName = "" } = {}) {
    var _a;
    const clean = (text || "").trim();
    const { text: normalized, hadRegionalScript } = normalizeForParsing(clean);
    const results = parse(normalized, /* @__PURE__ */ new Date(), { forwardDate: true });
    const primary = results[0];
    let start = null;
    let end = null;
    let dateTimeAmbiguous = true;
    let dateText = "";
    if (primary) {
      dateText = primary.text;
      start = primary.start ? primary.start.date() : null;
      end = primary.end ? primary.end.date() : null;
      const knownTime = (_a = primary.start) == null ? void 0 : _a.isCertain("hour");
      dateTimeAmbiguous = !start || !knownTime;
      if (start && !end) end = new Date(start.getTime() + DEFAULT_DURATION_MIN * 6e4);
    }
    const locText = extractLocationText(clean);
    const location = classifyLocation(locText);
    const title = extractTitle(clean);
    const host = extractHost(clean);
    const clarifications = [];
    if (!start) clarifications.push("date");
    else if (dateTimeAmbiguous) clarifications.push("time");
    if (location.needsUserInput) clarifications.push("location");
    return {
      source,
      chatName,
      rawText: clean,
      language: hadRegionalScript ? "regional-script" : "latin",
      title,
      host,
      start: start ? start.toISOString() : null,
      end: end ? end.toISOString() : null,
      dateText,
      dateTimeAmbiguous,
      timezone: config.google.timezone,
      location,
      clarifications,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
  }

  // src/web/calendar-link.js
  function calendarTemplateLink(draft) {
    var _a, _b, _c;
    const fmt = (d) => new Date(d).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const params = new URLSearchParams({ action: "TEMPLATE", text: draft.title || "Event" });
    if (draft.start) {
      const end = draft.end || new Date(new Date(draft.start).getTime() + 2 * 60 * 60 * 1e3).toISOString();
      params.set("dates", `${fmt(draft.start)}/${fmt(end)}`);
    }
    const loc = ((_a = draft.location) == null ? void 0 : _a.value) || ((_b = draft.location) == null ? void 0 : _b.mapsLink);
    if (loc) params.set("location", loc);
    const details = [
      draft.host && `Host: ${draft.host}`,
      ((_c = draft.location) == null ? void 0 : _c.mapsLink) && `Map: ${draft.location.mapsLink}`,
      draft.notes
    ].filter(Boolean).join("\n");
    if (details) params.set("details", details);
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  // src/web/entry.js
  globalThis.InviteKit = {
    detectInvite,
    parseInvite,
    classifyLocation,
    mapsSearchLink,
    calendarTemplateLink
  };
})();
