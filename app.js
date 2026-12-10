(() => {
  // -----------------------------
  // i18n (core UI)
  // -----------------------------
  const I18N = {
    en: {
      appTitle: "Photographer's Diary",
      appSubtitle: "Film roll logbook for cameras, settings, places & stories.",
      newRollTitle: "New Roll",
      camera: "Camera",
      cameraPh: "e.g., Konica Hexar AF",
      lens: "Lens",
      lensPh: "e.g., 35mm f/2",
      film: "Film Stock (select or type)",
      filmPh: "e.g., Kodak Portra 400",
      frames: "Number of Frames",
      framesPh: "e.g., 36",
      start: "Start Shooting",
      viewRolls: "View Saved Rolls",
      defaults: "Defaults",
      offline: "Offline",
      geoDefault: "Save GPS by default",
      geoPrecision: "GPS precision",
      geoHint: "Tip: use 3–4 decimals for privacy in public logs.",
      savedRolls: "Saved Rolls",
      filterRefs: "With refs",
      filterGeo: "With geo",
      exportAll: "Export All (ZIP)",
      importZip: "Import (ZIP)",
      back: "Back to New Roll",
      shots: "Shots",
      hide: "Hide",
      show: "Show",
      copyPrev: "Copy prev",
      finishRoll: "Finish Roll",
      exit: "Exit",
      time: "Time",
      shutter: "Shutter",
      aperture: "Aperture",
      iso: "ISO",
      ev: "EV",
      other: "Other",
      otherPh: "e.g., flash, filter, metering, push/pull note",
      location: "Location",
      save: "Save",
      get: "Get",
      notes: "Notes",
      notesPh: "e.g., Golden hour portrait, side light, subject in white shirt",
      reference: "Reference photo",
      refAdd: "Add / change",
      refRemove: "Remove reference",
      rollNotes: "Roll notes",
      rollNotesPh: "Dev / lab / scanning notes for this roll",
      prev: "Previous",
      next: "Next",
      finishShort: "Finish",
      notSet: "Not set",
      noRolls: "No saved rolls yet.",
      shotsLogged: "shots logged",
      edit: "Edit",
      map: "Map",
      mapTitle: "Roll map",
      mapClose: "Close",
      mapOffline: "Map tiles need a connection. Open a shot in maps instead:",
      openInMaps: "Open in maps",
      txt: "TXT",
      csv: "CSV",
      zip: "ZIP",
      del: "Delete",
      confirm: "Confirm",
      cancel: "Cancel",
      finishTitle: "Finish Roll?",
      finishText: "Do you want to save this roll? You can edit it later.",
      finishExitText: "Do you want to save this roll and return to the main screen?",
      exitTitle: "Exit?",
      exitText: "Any unsaved changes on this shot will be saved. Do you want to exit?",
      delTitle: "Delete Roll?",
      delText: "Delete this roll permanently?",
      invalidFrames: "Please enter a valid number of frames for your custom film.",
      geoNoSupport: "Geolocation is not supported by your browser.",
      locating: "Locating...",
      geoFail: "Unable to get location",
      zipFail: "Failed to generate ZIP.",
      storageFull: "Storage is full. Export your rolls (ZIP) now to avoid losing data.",
      backupReminder: "Reminder: back up your rolls with Export All (ZIP).",
      importFail: "Import failed.",
      imported: "Imported",
      saved: "Saved",
      exported: "Exported",
      updated: "Updated",
      langLabel: "EN",
      searchPh: "Search (film, camera, lens, notes)",
      allFormats: "All formats",
      now: "Now",
      rollsSubtitle: "Filter and export your logs.",
      switchLanguage: "Switch language",
      themeLight: "Switch to light theme",
      themeDark: "Switch to dark theme",
      formatLabel: "Film format",
      deleteFail: "Failed to delete the roll and its photos. Please try again.",
      importTooLarge: "Import failed: the ZIP file is too large (100 MB maximum).",
      actionFail: "The action could not be completed. Please try again."
    },
    ru: {
      appTitle: "Дневник плёночного фотографа",
      appSubtitle: "Журнал плёнок: камеры, настройки, места и заметки.",
      newRollTitle: "Новая плёнка",
      camera: "Камера",
      cameraPh: "например, Konica Hexar AF",
      lens: "Объектив",
      lensPh: "например, 35mm f/2",
      film: "Плёнка (выбери или напиши)",
      filmPh: "например, Kodak Portra 400",
      frames: "Количество кадров",
      framesPh: "например, 36",
      start: "Начать съёмку",
      viewRolls: "Сохранённые ролики",
      defaults: "По умолчанию",
      offline: "Оффлайн",
      geoDefault: "Сохранять GPS по умолчанию",
      geoPrecision: "Точность GPS",
      geoHint: "Совет: 3–4 знака — норм для приватности в публичных логах.",
      savedRolls: "Сохранённые ролики",
      filterRefs: "С рефами",
      filterGeo: "С гео",
      exportAll: "Экспорт всех (ZIP)",
      importZip: "Импорт (ZIP)",
      back: "К новому ролику",
      shots: "Кадры",
      hide: "Скрыть",
      show: "Показать",
      copyPrev: "Коп. пред",
      finishRoll: "Завершить",
      exit: "Выйти",
      time: "Время",
      shutter: "Выдержка",
      aperture: "Диафрагма",
      iso: "ISO",
      ev: "EV",
      other: "Дополнительно",
      otherPh: "например, вспышка, фильтр, замер, push/pull",
      location: "Локация",
      save: "Сохр.",
      get: "Получить",
      notes: "Заметки",
      notesPh: "например, портрет на закате, боковой свет, белая рубашка",
      reference: "Референс-фото",
      refAdd: "Добавить / изменить",
      refRemove: "Удалить реф",
      rollNotes: "Заметки по ролику",
      rollNotesPh: "Проявка / лаборатория / скан / итог по ролику",
      prev: "Назад",
      next: "Дальше",
      finishShort: "Готово",
      notSet: "Не указана",
      noRolls: "Пока нет сохранённых роликов.",
      shotsLogged: "кадров записано",
      edit: "Редактировать",
      map: "Карта",
      mapTitle: "Карта ролика",
      mapClose: "Закрыть",
      mapOffline: "Для карты нужен интернет. Откройте кадр в картах:",
      openInMaps: "Открыть в картах",
      txt: "TXT",
      csv: "CSV",
      zip: "ZIP",
      del: "Удалить",
      confirm: "Ок",
      cancel: "Отмена",
      finishTitle: "Завершить ролик?",
      finishText: "Сохранить этот ролик? Его можно будет отредактировать позже.",
      finishExitText: "Сохранить этот ролик и вернуться на главный экран?",
      exitTitle: "Выйти?",
      exitText: "Несохранённые изменения будут сохранены. Выйти?",
      delTitle: "Удалить ролик?",
      delText: "Удалить этот ролик безвозвратно?",
      invalidFrames: "Введите корректное количество кадров для плёнки.",
      geoNoSupport: "Геолокация не поддерживается браузером.",
      locating: "Определяем местоположение...",
      geoFail: "Не удалось получить локацию",
      zipFail: "Не удалось собрать ZIP.",
      storageFull: "Хранилище переполнено. Экспортируйте ролики (ZIP), чтобы не потерять данные.",
      backupReminder: "Напоминание: сделайте резервную копию — «Экспорт всех (ZIP)».",
      importFail: "Импорт не удался.",
      imported: "Импортировано",
      saved: "Сохранено",
      exported: "Экспортировано",
      updated: "Обновлено",
      langLabel: "RU",
      searchPh: "Поиск (плёнка, камера, объектив, заметки)",
      allFormats: "Все форматы",
      now: "Сейчас",
      rollsSubtitle: "Поиск, фильтры и экспорт записей.",
      switchLanguage: "Сменить язык",
      themeLight: "Включить светлую тему",
      themeDark: "Включить тёмную тему",
      formatLabel: "Формат плёнки",
      deleteFail: "Не удалось удалить плёнку и её фотографии. Попробуйте ещё раз.",
      importTooLarge: "Импорт не удался: ZIP-файл слишком большой (максимум 100 МБ).",
      actionFail: "Не удалось выполнить действие. Попробуйте ещё раз."
    }
  };
  const $ = id => document.getElementById(id);
  const el = {
    langToggle: $('lang-toggle'), themeToggle: $('theme-toggle'),
    themeIconLight: $('theme-icon-light'), themeIconDark: $('theme-icon-dark'),
    welcome: $('welcome-screen'), shooting: $('shooting-screen'), review: $('review-screen'),
    form: $('new-roll-form'), camera: $('camera'), lens: $('lens'), film: $('film'),
    filmDatalist: $('film-datalist'), customFramesWrap: $('custom-frames-container'), frames: $('frames'),
    viewRolls: $('view-rolls-btn'), geoDefaultToggle: $('geo-default-toggle'), geoDecimals: $('geo-decimals'),
    rollInfo: $('roll-info'), shotHeading: $('shot-number-heading'), shotIndicator: $('shot-indicator'),
    nextShotBtn: $('next-shot-btn'), nextShotLabel: $('next-shot-label'), prevShotBtn: $('prev-shot-btn'),
    finishRollBtn: $('finish-roll-btn'), exitBtn: $('back-to-welcome-btn'), copyPrevBtn: $('copy-prev-btn'),
    date: $('shot-date'), nowBtn: $('shot-date-now-btn'),
    shutterSlider: $('shutter-slider'), shutterValue: $('shutter-value'), shutterCustomWrap: $('shutter-custom-wrap'), shutterCustom: $('shutter-custom'),
    apertureSlider: $('aperture-slider'), apertureValue: $('aperture-value'), apertureCustomWrap: $('aperture-custom-wrap'), apertureCustom: $('aperture-custom'),
    isoSlider: $('iso-slider'), isoValue: $('iso-value'), isoCustomWrap: $('iso-custom-wrap'), isoCustom: $('iso-custom'),
    evSlider: $('ev-slider'), evValue: $('ev-value'), evCustomWrap: $('ev-custom-wrap'), evCustom: $('ev-custom'),
    other: $('shot-other'), notes: $('shot-notes'), geoThisShot: $('geo-this-shot'),
    locBtn: $('shot-location-btn'), locLabel: $('shot-location-label'),
    refBtn: $('shot-ref-btn'), refInput: $('shot-ref-input'), refPreviewWrap: $('shot-ref-preview-wrapper'),
    refPreview: $('shot-ref-preview'), refRemove: $('shot-ref-remove-btn'), refSize: $('shot-ref-size'),
    rollNotes: $('roll-notes'), shotGrid: $('shot-grid'), toggleShotGrid: $('toggle-shot-grid'),
    badgeProgress: $('roll-badge-progress'), badgeRefs: $('roll-badge-refs'), badgeGeo: $('roll-badge-geo'),
    rollsList: $('rolls-list'), backFromReview: $('back-to-welcome-from-review'),
    exportAllBtn: $('export-all-btn'), importZipBtn: $('import-zip-btn'), importZipInput: $('import-zip-input'),
    filterSearch: $('filter-search'), filterFormat: $('filter-format'), filterRefs: $('filter-refs'), filterGeo: $('filter-geo'),
    mapModal: $('map-modal'), mapModalTitle: $('map-modal-title'), mapModalClose: $('map-modal-close'),
    mapCanvas: $('map-canvas'), mapFallback: $('map-fallback'),
    modal: $('confirmation-modal'), modalTitle: $('modal-title'), modalText: $('modal-text'),
    modalCancel: $('modal-cancel-btn'), modalConfirm: $('modal-confirm-btn'), toast: $('toast')
  };
  const STORAGE = { settings: 'appSettings_v2', rolls: 'savedRolls_v2', legacyRolls: 'savedRolls' };
  const SCHEMA_VERSION = 2;
  const MAX_FRAMES = 500;
  const MAX_IMPORT_BYTES = 100 * 1024 * 1024;
  const MAX_IMPORT_ROLLS = 100;
  let state = { lang:'en', theme:'light', geoDefault:false, geoDecimals:4, currentRoll:null, currentShotIndex:0, savedRolls:[], customFilmStocks:[], shotGridVisible:true, refObjectUrl:null };

  function showToast(msg) {
    el.toast.textContent = msg; el.toast.classList.add('show');
    clearTimeout(showToast._t); showToast._t = setTimeout(() => el.toast.classList.remove('show'), 1200);
  }
  function debounce(fn, ms=350) { let t; return (...args) => { clearTimeout(t); t=setTimeout(() => fn(...args),ms); }; }
  function pad2(n) { return String(n).padStart(2,'0'); }
  function toDateTimeLocalValue(ts) { const d=new Date(ts); return `${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}T${pad2(d.getHours())}:${pad2(d.getMinutes())}`; }
  function fromDateTimeLocalValue(v) { const ts=new Date(v).getTime(); return Number.isFinite(ts) ? ts : Date.now(); }
  function roundCoord(x,d) { const p=10**d; return Math.round(x*p)/p; }
  function randomId(prefix='ref') { return `${prefix}_${Math.random().toString(16).slice(2)}_${Date.now().toString(16)}`; }
  function safeJsonParse(s,fallback) { try { return JSON.parse(s); } catch { return fallback; } }
  function asText(value,fallback='') { return typeof value === 'string' ? value : fallback; }
  function normalizedLocation(value) {
    if (!value || typeof value !== 'object') return null;
    const lat=Number(value.lat), lon=Number(value.lon);
    if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat)>90 || Math.abs(lon)>180) return null;
    return {lat,lon};
  }
  function isShotFilled(s) {
    if (!s || typeof s !== 'object') return false;
    const hasText=['notes','other'].some(k => asText(s[k]).trim().length>0);
    const hasExposure=['shutter','aperture','iso','ev'].some(k => asText(s[k],'Auto')!=='Auto');
    return hasText || hasExposure || !!normalizedLocation(s.location) || !!s.referenceId || !!s.legacyReference;
  }
  function base64ToUint8Array(base64) { const b=atob(base64), bytes=new Uint8Array(b.length); for(let i=0;i<b.length;i++) bytes[i]=b.charCodeAt(i); return bytes; }
  function dataUrlToBlob(dataUrl) {
    const [meta,b64]=dataUrl.split(','); const mime=(meta.match(/data:(.*?);base64/)||[])[1]||'image/jpeg';
    return new Blob([base64ToUint8Array(b64||'')],{type:mime});
  }
  function readExifFromArrayBuffer(buffer) {
    const result={timestamp:null,lat:null,lon:null};
    try {
      const view=new DataView(buffer); if(view.byteLength<4 || view.getUint16(0)!==0xFFD8) return result;
      let offset=2,tiffStart=-1;
      while(offset<view.byteLength-4) {
        const marker=view.getUint16(offset);
        if(marker===0xFFE1) { const start=offset+4; if(view.getUint32(start)===0x45786966) { tiffStart=start+6; break; } }
        if((marker&0xFF00)!==0xFF00) break; offset+=2+view.getUint16(offset+2);
      }
      if(tiffStart<0) return result;
      const le=view.getUint16(tiffStart)===0x4949, u16=o=>view.getUint16(o,le), u32=o=>view.getUint32(o,le);
      if(view.getUint16(tiffStart+2,le)!==0x002A) return result;
      const ifd0=tiffStart+u32(tiffStart+4), sizes={1:1,2:1,3:2,4:4,5:8,7:1,9:4,10:8};
      function valueOffset(entry,type,count) { const size=(sizes[type]||1)*count; return size<=4?entry+8:tiffStart+u32(entry+8); }
      function ascii(entry,type,count) { const o=valueOffset(entry,type,count); let s=''; for(let i=0;i<count;i++){const c=view.getUint8(o+i);if(!c)break;s+=String.fromCharCode(c);}return s; }
      function rationals(entry,type,count) { const o=valueOffset(entry,type,count),out=[]; for(let i=0;i<count;i++){const n=u32(o+i*8),d=u32(o+i*8+4);out.push(d?n/d:0);}return out; }
      function walk(ifd,cb) { if(ifd<=0||ifd>view.byteLength-2)return;const count=u16(ifd);for(let i=0;i<count;i++){const e=ifd+2+i*12;if(e+12>view.byteLength)break;cb(u16(e),u16(e+2),u32(e+4),e);} }
      let exifIfd=0,gpsIfd=0,original='',digitized='',basic='';
      walk(ifd0,(tag,type,count,e)=>{if(tag===0x8769)exifIfd=tiffStart+u32(e+8);else if(tag===0x8825)gpsIfd=tiffStart+u32(e+8);else if(tag===0x0132)basic=ascii(e,type,count);});
      if(exifIfd) walk(exifIfd,(tag,type,count,e)=>{if(tag===0x9003)original=ascii(e,type,count);else if(tag===0x9004)digitized=ascii(e,type,count);});
      const dt=original||digitized||basic;
      if(dt){const m=dt.match(/^(\d{4}):(\d{2}):(\d{2})[ T](\d{2}):(\d{2}):(\d{2})/);if(m){const ts=new Date(+m[1],+m[2]-1,+m[3],+m[4],+m[5],+m[6]).getTime();if(Number.isFinite(ts))result.timestamp=ts;}}
      if(gpsIfd){let latRef='N',lonRef='E',latArr=null,lonArr=null;walk(gpsIfd,(tag,type,count,e)=>{if(tag===1)latRef=ascii(e,type,count)||'N';else if(tag===2)latArr=rationals(e,type,count);else if(tag===3)lonRef=ascii(e,type,count)||'E';else if(tag===4)lonArr=rationals(e,type,count);});const dms=a=>a&&a.length>=3?a[0]+a[1]/60+a[2]/3600:null;let lat=dms(latArr),lon=dms(lonArr);if(lat!=null&&lon!=null){if(/S/i.test(latRef))lat=-lat;if(/W/i.test(lonRef))lon=-lon;result.lat=lat;result.lon=lon;}}
    } catch(e) { console.warn('EXIF parse failed',e); }
    return result;
  }

  const DB_NAME='film_diary_db',DB_VER=1; let dbPromise=null;
  function openDb() {
    if(dbPromise)return dbPromise;
    dbPromise=new Promise((resolve,reject)=>{const req=indexedDB.open(DB_NAME,DB_VER);req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('refs'))req.result.createObjectStore('refs',{keyPath:'id'});};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});
    return dbPromise;
  }
  async function idbPutRef(id,blob) { const db=await openDb();return new Promise((resolve,reject)=>{const tx=db.transaction('refs','readwrite');tx.objectStore('refs').put({id,mime:blob.type||'image/jpeg',blob});tx.oncomplete=()=>resolve(true);tx.onerror=()=>reject(tx.error);}); }
  async function idbGetRef(id) { const db=await openDb();return new Promise((resolve,reject)=>{const tx=db.transaction('refs','readonly'),req=tx.objectStore('refs').get(id);req.onsuccess=()=>resolve(req.result||null);req.onerror=()=>reject(req.error);}); }
  async function idbDeleteRef(id) { const db=await openDb();return new Promise((resolve,reject)=>{const tx=db.transaction('refs','readwrite');tx.objectStore('refs').delete(id);tx.oncomplete=()=>resolve(true);tx.onerror=()=>reject(tx.error);}); }
  const presetFilmTypes={
    'Kodak Portra 400 (135)':{name:'Kodak Portra 400',format:'135',frames:36},'Kodak Portra 400 (120)':{name:'Kodak Portra 400',format:'120',frames:12},
    'Kodak Gold 200 (135)':{name:'Kodak Gold 200',format:'135',frames:36},'Kodak Ektar 100 (135)':{name:'Kodak Ektar 100',format:'135',frames:36},
    'Ilford HP5 Plus 400 (135)':{name:'Ilford HP5 Plus 400',format:'135',frames:36},'Ilford HP5 Plus 400 (120)':{name:'Ilford HP5 Plus 400',format:'120',frames:12},
    'Ilford Delta 3200 (135)':{name:'Ilford Delta 3200',format:'135',frames:36},'Fujifilm Pro 400H (135)':{name:'Fujifilm Pro 400H',format:'135',frames:36},
    'Fujifilm Pro 400H (120)':{name:'Fujifilm Pro 400H',format:'120',frames:10},'Fujifilm Velvia 50 (135)':{name:'Fujifilm Velvia 50',format:'135',frames:36},
    'CineStill 800T (135)':{name:'CineStill 800T',format:'135',frames:36},'Lomography Color Negative 800 (135)':{name:'Lomography Color Negative 800',format:'135',frames:36}
  };
  const SHUTTER_VALUES=['Auto','1/8000','1/4000','1/2000','1/1000','1/500','1/250','1/125','1/60','1/30','1/15','1/8','1/4','1/2','1s','2s','4s','8s','15s','30s','Bulb','Custom'];
  const APERTURE_VALUES=['Auto','f/1.0','f/1.2','f/1.4','f/1.8','f/2','f/2.8','f/4','f/5.6','f/8','f/11','f/16','f/22','Custom'];
  const ISO_VALUES=['Auto','25','50','100','200','400','800','1600','3200','6400','Custom'];
  const EV_VALUES=['Auto','-3.0','-2.7','-2.3','-2.0','-1.7','-1.3','-1.0','-0.7','-0.3','0',' +0.3','+0.7','+1.0','+1.3','+1.7','+2.0','+2.3','+2.7','+3.0','Custom'];

  function updateThemeIcons(theme) { el.themeIconLight.classList.toggle('hidden',theme==='dark');el.themeIconDark.classList.toggle('hidden',theme!=='dark'); }
  function applyTheme(theme) { state.theme=theme;document.documentElement.className=theme;localStorage.setItem('theme',theme);updateThemeIcons(theme);el.themeToggle.setAttribute('aria-label',theme==='dark'?t().themeLight:t().themeDark); }
  function t(){return I18N[state.lang]||I18N.en;}
  function applyLang(lang) {
    state.lang=(lang in I18N)?lang:'en';localStorage.setItem('lang',state.lang);document.documentElement.lang=state.lang;const L=t();
    const labels={appTitle:'i18n-appTitle',appSubtitle:'i18n-appSubtitle',newRollTitle:'i18n-newRollTitle',camera:'i18n-cameraLabel',lens:'i18n-lensLabel',film:'i18n-filmLabel',frames:'i18n-framesLabel',start:'i18n-startShootingBtn',defaults:'i18n-privacyTitle',offline:'i18n-offlineBadge',geoDefault:'i18n-geoDefaultLabel',geoPrecision:'i18n-geoPrecisionLabel',geoHint:'i18n-geoHint',savedRolls:'i18n-savedRollsTitle',filterRefs:'i18n-filterRefs',filterGeo:'i18n-filterGeo',shots:'i18n-shotNavLabel',time:'i18n-timeLabel',shutter:'i18n-shutterLabel',aperture:'i18n-apertureLabel',iso:'i18n-isoLabel',ev:'i18n-evLabel',other:'i18n-otherLabel',location:'i18n-locationLabel',save:'i18n-geoThisShotLabel',notes:'i18n-notesLabel',reference:'i18n-referenceLabel',rollNotes:'i18n-rollNotesTitle'};
    Object.entries(labels).forEach(([key,id])=>{$(id).textContent=L[key];});
    el.viewRolls.textContent=L.viewRolls;el.exportAllBtn.textContent=L.exportAll;el.importZipBtn.textContent=L.importZip;el.backFromReview.textContent=L.back;
    el.toggleShotGrid.textContent=state.shotGridVisible?L.hide:L.show;el.copyPrevBtn.textContent=L.copyPrev;el.finishRollBtn.textContent=L.finishRoll;el.exitBtn.textContent=L.exit;
    el.locBtn.textContent=L.get;el.refBtn.textContent=L.refAdd;el.refRemove.textContent=L.refRemove;el.prevShotBtn.textContent=L.prev;el.nextShotLabel.textContent=L.next;
    [[el.camera,L.cameraPh],[el.lens,L.lensPh],[el.film,L.filmPh],[el.frames,L.framesPh],[el.other,L.otherPh],[el.notes,L.notesPh],[el.rollNotes,L.rollNotesPh],[el.filterSearch,L.searchPh]].forEach(([node,text])=>node.placeholder=text);
    el.filterSearch.setAttribute('aria-label',L.searchPh);el.filterFormat.options[0].textContent=L.allFormats;el.filterFormat.setAttribute('aria-label',L.formatLabel);
    el.nowBtn.textContent=L.now;el.langToggle.textContent=L.langLabel;el.langToggle.setAttribute('aria-label',L.switchLanguage);
    el.themeToggle.setAttribute('aria-label',state.theme==='dark'?L.themeLight:L.themeDark);$('rolls-subtitle').textContent=L.rollsSubtitle;
    el.modalCancel.textContent=L.cancel;el.modalConfirm.textContent=L.confirm;
    if(el.review.classList.contains('active'))renderSavedRolls();if(state.currentRoll)updateShootingScreen();
  }
  function loadSettings(){const s=safeJsonParse(localStorage.getItem(STORAGE.settings),{})||{};state.geoDefault=!!s.geoDefault;state.geoDecimals=Number.isFinite(s.geoDecimals)?s.geoDecimals:4;el.geoDefaultToggle.checked=state.geoDefault;el.geoDecimals.value=String(state.geoDecimals);}
  function saveSettings(){localStorage.setItem(STORAGE.settings,JSON.stringify({geoDefault:state.geoDefault,geoDecimals:state.geoDecimals}));}
  function loadRolls(){const v2=safeJsonParse(localStorage.getItem(STORAGE.rolls),null);if(Array.isArray(v2)){state.savedRolls=v2;return;}const legacy=safeJsonParse(localStorage.getItem(STORAGE.legacyRolls),[]);if(Array.isArray(legacy)&&legacy.length){state.savedRolls=legacy.map(migrateLegacyRoll);persistRolls();showToast(`${t().updated}: v2`);return;}state.savedRolls=[];}
  function persistRolls(){try{localStorage.setItem(STORAGE.rolls,JSON.stringify(state.savedRolls));localStorage.setItem('rollsDirty','1');}catch(e){console.error('persistRolls failed',e);showToast(t().storageFull);alert(t().storageFull);}}
  function markExported(){try{localStorage.setItem('lastExportAt',String(Date.now()));localStorage.setItem('rollsDirty','0');}catch{}}
  function maybeBackupReminder(){if(state.savedRolls.length<2||localStorage.getItem('rollsDirty')!=='1')return;const last=parseInt(localStorage.getItem('lastExportAt')||'0',10);if(!last||(Date.now()-last)/86400000>14)showToast(t().backupReminder);}
  async function requestPersistentStorage(){try{if(navigator.storage&&navigator.storage.persist){const already=await navigator.storage.persisted();if(!already)await navigator.storage.persist();}}catch{}}
  function migrateLegacyRoll(r){const out={schemaVersion:SCHEMA_VERSION,id:r.id||Date.now(),camera:r.camera||'',lens:r.lens||'',filmName:r.filmName||'Unknown',filmFormat:r.filmFormat||'Custom',totalFrames:r.totalFrames||(r.shots?r.shots.length:36),startDate:r.startDate||new Date().toISOString(),rollNotes:r.rollNotes||'',shots:[]};const shots=Array.isArray(r.shots)?r.shots:[];out.shots=shots.map((s,idx)=>({shotNumber:s.shotNumber||idx+1,timestamp:Number.isFinite(s.timestamp)?s.timestamp:(s.date?new Date(s.date).getTime():Date.now()),shutter:'Auto',shutterCustom:'',aperture:'Auto',apertureCustom:'',iso:'Auto',isoCustom:'',ev:'Auto',evCustom:'',other:(s.other||s.settings||'').trim(),notes:s.description||'',location:normalizedLocation(s.location),referenceId:null,legacyReference:s.reference||null,saveGeo:!!s.location}));return out;}
  function populateFilmDatalist(){el.filmDatalist.replaceChildren();[...Object.keys(presetFilmTypes),...state.customFilmStocks].forEach(name=>{const opt=document.createElement('option');opt.value=name;el.filmDatalist.appendChild(opt);});}
  function showPage(id){document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));$(id).classList.add('active');}
  function startNewRoll(camera,lens,filmDetails){state.currentRoll={schemaVersion:SCHEMA_VERSION,id:Date.now(),camera,lens,filmName:filmDetails.name,filmFormat:filmDetails.format,totalFrames:filmDetails.frames,startDate:new Date().toISOString(),rollNotes:'',shots:Array.from({length:filmDetails.frames},(_,i)=>({shotNumber:i+1,timestamp:Date.now(),shutter:'Auto',shutterCustom:'',aperture:'Auto',apertureCustom:'',iso:'Auto',isoCustom:'',ev:'Auto',evCustom:'',other:'',notes:'',location:null,saveGeo:state.geoDefault,referenceId:null,legacyReference:null}))};state.currentShotIndex=0;upsertCurrentRoll();updateShootingScreen();showPage('shooting-screen');}
  function upsertCurrentRoll(){if(!state.currentRoll)return;const idx=state.savedRolls.findIndex(r=>r.id===state.currentRoll.id);if(idx>=0)state.savedRolls[idx]=state.currentRoll;else state.savedRolls.push(state.currentRoll);persistRolls();}
  function setupSlider(sliderEl,values,valueEl,customWrapEl,customInputEl,onChange){sliderEl.max=String(values.length-1);function applyIndex(idx){const v=values[idx];valueEl.textContent=v;customWrapEl.classList.toggle('hidden',v!=='Custom');onChange(v);}sliderEl.addEventListener('input',()=>applyIndex(Number(sliderEl.value)));customInputEl.addEventListener('input',debounce(()=>onChange('Custom'),250));return{setValue:(v,customV='')=>{const idx=Math.max(0,values.indexOf(v));sliderEl.value=String(idx);customInputEl.value=customV||'';applyIndex(idx);},getValue:()=>({v:values[Number(sliderEl.value)]||'Auto',custom:customInputEl.value.trim()})};}
  const slider={};
  async function maybeMigrateLegacyReferenceForShot(shot){if(!shot||!shot.legacyReference)return;try{const blob=dataUrlToBlob(shot.legacyReference),id=randomId('ref');await idbPutRef(id,blob);shot.referenceId=id;shot.legacyReference=null;upsertCurrentRoll();}catch(e){console.error('legacy ref migrate failed',e);}}
  async function updateReferencePreview(shot){if(state.refObjectUrl){URL.revokeObjectURL(state.refObjectUrl);state.refObjectUrl=null;}el.refSize.textContent='';if(!shot.referenceId){el.refPreviewWrap.style.display='none';el.refPreview.src='';el.refRemove.style.display='none';return;}const rec=await idbGetRef(shot.referenceId);if(!rec||!rec.blob){el.refPreviewWrap.style.display='none';el.refPreview.src='';el.refRemove.style.display='none';return;}const url=URL.createObjectURL(rec.blob);state.refObjectUrl=url;el.refPreviewWrap.style.display='block';el.refPreview.src=url;el.refRemove.style.display='inline';el.refSize.textContent=`${Math.round(rec.blob.size/1024)} KB`;}
  function countRollStats(roll){const shots=roll.shots||[];return{filled:shots.filter(isShotFilled).length,refs:shots.filter(s=>!!s.referenceId).length,geo:shots.filter(s=>!!normalizedLocation(s.location)).length};}
  function buildShotGrid(roll){el.shotGrid.replaceChildren();const{filled,refs,geo}=countRollStats(roll);el.badgeProgress.textContent=`${filled}/${roll.totalFrames}`;el.badgeRefs.textContent=`🖼 ${refs}`;el.badgeGeo.textContent=`📍 ${geo}`;roll.shots.forEach((s,idx)=>{const btn=document.createElement('button');btn.className='shot-pill';btn.textContent=`${s.shotNumber}`;if(idx===state.currentShotIndex)btn.classList.add('active');if(isShotFilled(s))btn.classList.add('filled');if(s.referenceId)btn.classList.add('hasref');if(normalizedLocation(s.location))btn.classList.add('hasgeo');btn.addEventListener('click',()=>{saveCurrentShotImmediate();state.currentShotIndex=idx;updateShootingScreen();});el.shotGrid.appendChild(btn);});}
  async function updateShootingScreen(){const roll=state.currentRoll;if(!roll)return;const L=t(),shot=roll.shots[state.currentShotIndex];el.rollInfo.textContent=`${roll.camera} | ${roll.lens} | ${roll.filmName}`;el.shotHeading.textContent=state.lang==='ru'?`Кадр ${shot.shotNumber}`:`Shot ${shot.shotNumber}`;el.shotIndicator.textContent=`${state.currentShotIndex+1} / ${roll.totalFrames}`;el.prevShotBtn.disabled=state.currentShotIndex===0;el.prevShotBtn.style.opacity=el.prevShotBtn.disabled?'0.5':'1';el.nextShotLabel.textContent=state.currentShotIndex===roll.totalFrames-1?L.finishShort:L.next;el.date.value=toDateTimeLocalValue(shot.timestamp||Date.now());slider.shutter.setValue(shot.shutter||'Auto',shot.shutterCustom||'');slider.aperture.setValue(shot.aperture||'Auto',shot.apertureCustom||'');slider.iso.setValue(shot.iso||'Auto',shot.isoCustom||'');slider.ev.setValue(shot.ev||'Auto',shot.evCustom||'');el.other.value=shot.other||'';el.notes.value=shot.notes||'';el.rollNotes.value=roll.rollNotes||'';el.geoThisShot.checked=!!shot.saveGeo;const loc=normalizedLocation(shot.location);if(loc){el.locLabel.replaceChildren();const a=document.createElement('a');a.href=`https://www.openstreetmap.org/?mlat=${loc.lat}&mlon=${loc.lon}#map=16/${loc.lat}/${loc.lon}`;a.target='_blank';a.rel='noopener noreferrer';a.className='underline hover:opacity-100';a.textContent=`${loc.lat.toFixed(5)}, ${loc.lon.toFixed(5)}`;el.locLabel.appendChild(a);}else el.locLabel.textContent=L.notSet;await maybeMigrateLegacyReferenceForShot(shot);await updateReferencePreview(shot);if(state.shotGridVisible){el.shotGrid.style.display='flex';buildShotGrid(roll);}else el.shotGrid.style.display='none';}
  function saveCurrentShotImmediate(){const roll=state.currentRoll;if(!roll)return;const shot=roll.shots[state.currentShotIndex];shot.timestamp=fromDateTimeLocalValue(el.date.value);const s=slider.shutter.getValue(),a=slider.aperture.getValue(),iso=slider.iso.getValue(),ev=slider.ev.getValue();shot.shutter=s.v;shot.shutterCustom=s.v==='Custom'?s.custom:'';shot.aperture=a.v;shot.apertureCustom=a.v==='Custom'?a.custom:'';shot.iso=iso.v;shot.isoCustom=iso.v==='Custom'?iso.custom:'';shot.ev=ev.v;shot.evCustom=ev.v==='Custom'?ev.custom:'';shot.other=el.other.value;shot.notes=el.notes.value;roll.rollNotes=el.rollNotes.value;shot.saveGeo=!!el.geoThisShot.checked;if(!shot.saveGeo)shot.location=null;upsertCurrentRoll();}
  const saveCurrentShot=debounce(()=>{saveCurrentShotImmediate();showToast(t().saved);if(state.currentRoll&&state.shotGridVisible)buildShotGrid(state.currentRoll);},450);
  function getLocationForShot(){const L=t();if(!navigator.geolocation){alert(L.geoNoSupport);return;}const roll=state.currentRoll;if(!roll)return;const shot=roll.shots[state.currentShotIndex];if(!shot.saveGeo){shot.saveGeo=true;el.geoThisShot.checked=true;}el.locLabel.textContent=L.locating;navigator.geolocation.getCurrentPosition(pos=>{shot.location={lat:roundCoord(pos.coords.latitude,state.geoDecimals),lon:roundCoord(pos.coords.longitude,state.geoDecimals)};saveCurrentShotImmediate();updateShootingScreen();showToast(L.updated);},err=>{console.error(err);el.locLabel.textContent=L.geoFail;},{enableHighAccuracy:true,timeout:10000});}
  async function saveReferenceFromFile(file){const roll=state.currentRoll;if(!roll)return;const shot=roll.shots[state.currentShotIndex];let exif={timestamp:null,lat:null,lon:null};try{exif=readExifFromArrayBuffer(await file.arrayBuffer());}catch{}const reader=new FileReader(),dataUrl=await new Promise((resolve,reject)=>{reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file);});const img=new Image();await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject;img.src=dataUrl;});let w=img.width,h=img.height;if(w>1024||h>1024){const ratio=Math.min(1024/w,1024/h);w=Math.round(w*ratio);h=Math.round(h*ratio);}const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;canvas.getContext('2d').drawImage(img,0,0,w,h);const blob=dataUrlToBlob(canvas.toDataURL('image/jpeg',0.8)),id=randomId('ref');await idbPutRef(id,blob);if(shot.referenceId){try{await idbDeleteRef(shot.referenceId);}catch{}}shot.referenceId=id;shot.legacyReference=null;saveCurrentShotImmediate();await updateReferencePreview(shot);if(state.shotGridVisible)buildShotGrid(roll);showToast(t().updated);maybeOfferExif(shot,exif);}
  function maybeOfferExif(shot,exif){if(!exif||(exif.timestamp==null&&exif.lat==null))return;const ru=state.lang==='ru',lines=[];if(exif.timestamp!=null)lines.push((ru?'Снято: ':'Taken: ')+new Date(exif.timestamp).toLocaleString());if(exif.lat!=null&&exif.lon!=null)lines.push((ru?'Локация: ':'Location: ')+`${exif.lat.toFixed(5)}, ${exif.lon.toFixed(5)}`);showConfirm(ru?'Данные из фото':'Use photo details?',(ru?'В фото найдены данные. Применить к этому кадру? — ':'This photo has embedded metadata. Apply it to this shot? — ')+lines.join(' · '),()=>{if(exif.timestamp!=null){shot.timestamp=exif.timestamp;el.date.value=toDateTimeLocalValue(shot.timestamp);}if(exif.lat!=null&&exif.lon!=null){shot.location={lat:roundCoord(exif.lat,state.geoDecimals),lon:roundCoord(exif.lon,state.geoDecimals)};shot.saveGeo=true;el.geoThisShot.checked=true;}saveCurrentShotImmediate();updateShootingScreen();showToast(t().updated);});}
  async function removeReference(){const roll=state.currentRoll;if(!roll)return;const shot=roll.shots[state.currentShotIndex];if(shot.referenceId){try{await idbDeleteRef(shot.referenceId);}catch{}shot.referenceId=null;saveCurrentShotImmediate();await updateReferencePreview(shot);if(state.shotGridVisible)buildShotGrid(roll);showToast(t().updated);}}
  function copyPrevShot(){const roll=state.currentRoll;if(!roll||state.currentShotIndex===0)return;const prev=roll.shots[state.currentShotIndex-1];slider.shutter.setValue(prev.shutter||'Auto',prev.shutterCustom||'');slider.aperture.setValue(prev.aperture||'Auto',prev.apertureCustom||'');slider.iso.setValue(prev.iso||'Auto',prev.isoCustom||'');slider.ev.setValue(prev.ev||'Auto',prev.evCustom||'');el.other.value=asText(prev.other);saveCurrentShotImmediate();updateShootingScreen();showToast(t().updated);}
  function downloadBlob(blob,filename){const a=document.createElement('a'),url=URL.createObjectURL(blob);a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  function exportRollTxt(roll){let content=`Film Photography Log\n=====================\nID: ${roll.id}\nDate Started: ${new Date(roll.startDate).toLocaleString()}\nCamera: ${roll.camera}\nLens: ${roll.lens}\nFilm: ${roll.filmName} (${roll.filmFormat})\n`;if(roll.rollNotes)content+=`Roll Notes: ${roll.rollNotes}\n`;content+='=====================\n\n';roll.shots.forEach(s=>{if(!isShotFilled(s))return;content+=`Shot ${s.shotNumber}:\n  Time: ${s.timestamp?new Date(s.timestamp).toLocaleString():''}\n  Shutter: ${s.shutter}${s.shutter==='Custom'&&s.shutterCustom?` (${s.shutterCustom})`:''}\n  Aperture: ${s.aperture}${s.aperture==='Custom'&&s.apertureCustom?` (${s.apertureCustom})`:''}\n  ISO: ${s.iso}${s.iso==='Custom'&&s.isoCustom?` (${s.isoCustom})`:''}\n  EV: ${s.ev}${s.ev==='Custom'&&s.evCustom?` (${s.evCustom})`:''}\n  Other: ${s.other||''}\n  Notes: ${s.notes||''}\n`;const loc=normalizedLocation(s.location);if(loc)content+=`  Location: ${loc.lat}, ${loc.lon}\n`;if(s.referenceId)content+='  Reference: yes\n';content+='\n';});return new Blob([content],{type:'text/plain'});}
  function csvCell(value){let s=String(value??'');if(/^[=+@]/.test(s)||(/^-\D/.test(s)))s="'"+s;return `"${s.replace(/"/g,'""')}"`;}
  function exportRollCsv(roll){const header=['Shot','Timestamp','Shutter','Aperture','ISO','EV','Other','Notes','Lat','Lon','HasRef','Camera','Lens','Film','Format','RollId'],lines=[header.map(csvCell).join(',')];roll.shots.forEach(s=>{if(!isShotFilled(s))return;const loc=normalizedLocation(s.location);lines.push([s.shotNumber,s.timestamp?new Date(s.timestamp).toISOString():'',s.shutter==='Custom'?s.shutterCustom:s.shutter,s.aperture==='Custom'?s.apertureCustom:s.aperture,s.iso==='Custom'?s.isoCustom:s.iso,s.ev==='Custom'?s.evCustom:s.ev,s.other||'',s.notes||'',loc?loc.lat:'',loc?loc.lon:'',s.referenceId?1:0,roll.camera||'',roll.lens||'',roll.filmName||'',roll.filmFormat||'',roll.id].map(csvCell).join(','));});return new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'});}
  async function exportRollZip(roll){if(typeof JSZip==='undefined')throw new Error('JSZip missing');const zip=new JSZip(),obj=JSON.parse(JSON.stringify(roll));obj.shots.forEach(s=>{s.referenceFile=s.referenceId?`refs/shot_${String(s.shotNumber).padStart(2,'0')}.jpg`:null;delete s.legacyReference;});zip.file('roll.json',JSON.stringify(obj,null,2));for(const s of roll.shots){if(!s.referenceId)continue;const rec=await idbGetRef(s.referenceId);if(rec&&rec.blob)zip.file(`refs/shot_${String(s.shotNumber).padStart(2,'0')}.jpg`,rec.blob);}return zip.generateAsync({type:'blob'});}
  async function exportAllZip(){if(typeof JSZip==='undefined'){alert(t().zipFail);return;}const zip=new JSZip();for(const roll of state.savedRolls){const folder=zip.folder(`roll_${String(roll.id)}`),obj=JSON.parse(JSON.stringify(roll));obj.shots.forEach(s=>{s.referenceFile=s.referenceId?`refs/shot_${String(s.shotNumber).padStart(2,'0')}.jpg`:null;delete s.legacyReference;});folder.file('roll.json',JSON.stringify(obj,null,2));for(const s of roll.shots){if(!s.referenceId)continue;const rec=await idbGetRef(s.referenceId);if(rec&&rec.blob)folder.file(`refs/shot_${String(s.shotNumber).padStart(2,'0')}.jpg`,rec.blob);}}downloadBlob(await zip.generateAsync({type:'blob'}),`film_diary_all_${Date.now()}.zip`);markExported();showToast(t().exported);}
  async function importFromZipFile(file){if(typeof JSZip==='undefined')throw new Error('JSZip missing');if(file.size>MAX_IMPORT_BYTES)throw new Error(t().importTooLarge);const zip=await JSZip.loadAsync(file),paths=Object.keys(zip.files).filter(p=>p.endsWith('roll.json')).slice(0,MAX_IMPORT_ROLLS+1);if(!paths.length)throw new Error('No roll.json found');if(paths.length>MAX_IMPORT_ROLLS)throw new Error('Too many rolls');let importedCount=0;for(const path of paths){const roll=normalizeImportedRoll(JSON.parse(await zip.file(path).async('string'))),base=path.replace(/roll\.json$/,'');for(const s of roll.shots){if(!s.referenceFile){s.referenceId=null;continue;}const f=zip.file(base+s.referenceFile);if(!f){s.referenceId=null;continue;}const id=randomId('ref');await idbPutRef(id,await f.async('blob'));s.referenceId=id;}roll.shots.forEach(s=>{delete s.referenceFile;delete s.legacyReference;});if(state.savedRolls.some(r=>r.id===roll.id))roll.id=Date.now()+Math.floor(Math.random()*999);state.savedRolls.push(roll);importedCount++;}persistRolls();showToast(`${t().imported}: ${importedCount}`);}
  function normalizeImportedRoll(r){if(!r||typeof r!=='object'||Array.isArray(r))throw new Error('Invalid roll');const out={schemaVersion:SCHEMA_VERSION,id:Number.isFinite(Number(r.id))?Number(r.id):Date.now(),camera:asText(r.camera),lens:asText(r.lens),filmName:asText(r.filmName,'Unknown'),filmFormat:asText(r.filmFormat,'Custom'),totalFrames:Math.min(MAX_FRAMES,Math.max(1,Number(r.totalFrames)||(Array.isArray(r.shots)?r.shots.length:36))),startDate:asText(r.startDate,new Date().toISOString()),rollNotes:asText(r.rollNotes),shots:[]};const shots=Array.isArray(r.shots)?r.shots:[];out.shots=shots.slice(0,MAX_FRAMES).map((s,idx)=>({shotNumber:Number(s.shotNumber)||idx+1,timestamp:Number.isFinite(Number(s.timestamp))?Number(s.timestamp):(s.date?new Date(s.date).getTime():Date.now()),shutter:asText(s.shutter,'Auto'),shutterCustom:asText(s.shutterCustom),aperture:asText(s.aperture,'Auto'),apertureCustom:asText(s.apertureCustom),iso:asText(s.iso,'Auto'),isoCustom:asText(s.isoCustom),ev:asText(s.ev,'Auto'),evCustom:asText(s.evCustom),other:asText(s.other,asText(s.settings)),notes:asText(s.notes,asText(s.description)),location:normalizedLocation(s.location),saveGeo:s.saveGeo??!!normalizedLocation(s.location),referenceId:null,referenceFile:asText(s.referenceFile)||null,legacyReference:null}));while(out.shots.length<out.totalFrames)out.shots.push({shotNumber:out.shots.length+1,timestamp:Date.now(),shutter:'Auto',shutterCustom:'',aperture:'Auto',apertureCustom:'',iso:'Auto',isoCustom:'',ev:'Auto',evCustom:'',other:'',notes:'',location:null,saveGeo:false,referenceId:null,legacyReference:null});out.shots=out.shots.slice(0,out.totalFrames);return out;}
  function rollMatchesFilters(roll){const q=(el.filterSearch.value||'').trim().toLowerCase(),format=el.filterFormat.value;if(format!=='all'&&(roll.filmFormat||'Custom')!==format)return false;if(el.filterRefs.checked&&!(roll.shots||[]).some(s=>!!s.referenceId))return false;if(el.filterGeo.checked&&!(roll.shots||[]).some(s=>!!normalizedLocation(s.location)))return false;if(!q)return true;return [roll.filmName,roll.filmFormat,roll.camera,roll.lens,roll.rollNotes,...(roll.shots||[]).map(s=>`${s.other||''} ${s.notes||''}`)].join(' ').toLowerCase().includes(q);}
  function renderSavedRolls(){const L=t();el.rollsList.replaceChildren();const sorted=[...state.savedRolls].filter(rollMatchesFilters).sort((a,b)=>new Date(b.startDate)-new Date(a.startDate));if(!sorted.length){const p=document.createElement('p');p.className='text-center opacity-75 text-sm';p.textContent=L.noRolls;el.rollsList.appendChild(p);return;}for(const roll of sorted){const{filled,refs,geo}=countRollStats(roll),card=document.createElement('div');card.className='card p-4 rounded-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-4';const info=document.createElement('div');info.className='min-w-0';const title=document.createElement('p');title.className='font-bold truncate';title.textContent=`${roll.filmName} (${roll.filmFormat||'Custom'})`;const meta=document.createElement('p');meta.className='text-sm opacity-75 truncate';meta.textContent=`${roll.camera} | ${new Date(roll.startDate).toLocaleDateString()}`;const badges=document.createElement('div');badges.className='mt-2 flex flex-wrap gap-2';[`✅ ${filled}/${roll.totalFrames}`,`🖼 ${refs}`,`📍 ${geo}`,...(roll.rollNotes?['📝']:[])].forEach(text=>{const badge=document.createElement('span');badge.className='badge';badge.textContent=text;badges.appendChild(badge);});info.append(title,meta,badges);const actions=document.createElement('div');actions.className='flex flex-wrap gap-2 self-stretch md:self-center justify-start md:justify-end';const buttons=[['edit-roll-btn',L.edit],...(geo>0?[['map-roll-btn',L.map]]:[]),['export-txt-btn',L.txt],['export-csv-btn',L.csv],['export-zip-btn',L.zip],['delete-roll-btn',L.del]];buttons.forEach(([className,text])=>{const btn=document.createElement('button');btn.className=`${className==='delete-roll-btn'?'bg-red-600 text-white hover:bg-red-700':'btn-secondary'} text-sm px-3 py-1.5 rounded-md ${className}`;btn.dataset.id=roll.id;btn.textContent=text;actions.appendChild(btn);});card.append(info,actions);el.rollsList.appendChild(card);}}
  let lastDialogTrigger=null;
  function visibleDialog(){return [el.modal,el.mapModal].find(d=>!d.classList.contains('hidden'))||null;}
  function openDialog(dialog,initialFocus){lastDialogTrigger=document.activeElement;dialog.classList.remove('hidden');dialog.classList.add('flex');[el.welcome,el.shooting,el.review].forEach(p=>p.inert=true);(initialFocus||dialog.querySelector('button')).focus();}
  function closeDialog(dialog){dialog.classList.add('hidden');dialog.classList.remove('flex');[el.welcome,el.shooting,el.review].forEach(p=>p.inert=false);if(lastDialogTrigger&&lastDialogTrigger.isConnected)lastDialogTrigger.focus();lastDialogTrigger=null;}
  document.addEventListener('keydown',e=>{const dialog=visibleDialog();if(!dialog)return;if(e.key==='Escape'){e.preventDefault();dialog===el.mapModal?closeMapModal():hideModal();return;}if(e.key!=='Tab')return;const items=[...dialog.querySelectorAll('button:not(:disabled),a[href],input,select,textarea,[tabindex]:not([tabindex="-1"])')].filter(n=>n.getClientRects().length);if(!items.length)return;const first=items[0],last=items.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}});
  function showConfirm(title,text,onConfirm){el.modalTitle.textContent=title;el.modalText.textContent=text;const newBtn=el.modalConfirm.cloneNode(true);el.modalConfirm.parentNode.replaceChild(newBtn,el.modalConfirm);el.modalConfirm=newBtn;el.modalConfirm.textContent=t().confirm;el.modalCancel.textContent=t().cancel;el.modalConfirm.onclick=async()=>{el.modalConfirm.disabled=true;try{await onConfirm();closeDialog(el.modal);}catch(error){console.error('Confirmation action failed',error);alert(t().actionFail);}finally{el.modalConfirm.disabled=false;}};openDialog(el.modal,el.modalCancel);}
  function hideModal(){closeDialog(el.modal);}
  let leafletPromise=null,mapInstance=null;
  function loadScript(src){return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.async=true;s.onload=resolve;s.onerror=reject;document.head.appendChild(s);});}
  function loadLeaflet(){if(window.L)return Promise.resolve(window.L);if(leafletPromise)return leafletPromise;leafletPromise=(async()=>{if(!document.getElementById('leaflet-css')){const link=document.createElement('link');link.id='leaflet-css';link.rel='stylesheet';link.href='./vendor/leaflet.css';document.head.appendChild(link);}await loadScript('./vendor/leaflet.js');return window.L;})();return leafletPromise;}
  function shotsWithGeo(roll){return(roll.shots||[]).filter(s=>normalizedLocation(s.location)).map(s=>({n:s.shotNumber,lat:s.location.lat,lon:s.location.lon,notes:s.notes||''}));}
  function showMapFallback(points){const L=t();el.mapCanvas.style.display='none';el.mapFallback.classList.remove('hidden');const hint=document.createElement('p');hint.className='opacity-75 mb-2';hint.textContent=L.mapOffline;const rows=points.map(p=>{const row=document.createElement('div');row.className='flex items-center justify-between gap-3 border-b py-1';row.style.borderColor='var(--border-color)';const label=document.createElement('span');label.className='opacity-80';label.textContent=`#${p.n} — ${p.lat.toFixed(5)}, ${p.lon.toFixed(5)}`;const link=document.createElement('a');link.className='underline whitespace-nowrap';link.target='_blank';link.rel='noopener noreferrer';link.href=`https://www.openstreetmap.org/?mlat=${p.lat}&mlon=${p.lon}#map=16/${p.lat}/${p.lon}`;link.textContent=L.openInMaps;row.append(label,link);return row;});el.mapFallback.replaceChildren(hint,...rows);}
  async function openRollMap(roll){const L=t(),points=shotsWithGeo(roll);el.mapModalTitle.textContent=`${L.mapTitle} — ${roll.filmName}`;el.mapModalClose.textContent=L.mapClose;el.mapFallback.classList.add('hidden');el.mapCanvas.style.display='block';openDialog(el.mapModal,el.mapModalClose);if(!points.length){showMapFallback([]);return;}try{const Lf=await loadLeaflet();if(!Lf)throw new Error('Leaflet unavailable');if(mapInstance){mapInstance.remove();mapInstance=null;}el.mapCanvas.replaceChildren();mapInstance=Lf.map(el.mapCanvas);Lf.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(mapInstance);const icon=Lf.divIcon({className:'shot-map-marker',html:'',iconSize:[28,28],iconAnchor:[14,14],popupAnchor:[0,-16]});const markers=points.map(p=>{const popup=document.createElement('div'),title=document.createElement('strong');title.textContent=`#${p.n}`;popup.appendChild(title);if(p.notes)popup.appendChild(document.createTextNode(` — ${p.notes}`));return Lf.marker([p.lat,p.lon],{icon}).addTo(mapInstance).bindPopup(popup);});mapInstance.fitBounds(Lf.featureGroup(markers).getBounds().pad(0.2));setTimeout(()=>mapInstance&&mapInstance.invalidateSize(),100);}catch(e){console.warn('map load failed',e);showMapFallback(points);}}
  function closeMapModal(){closeDialog(el.mapModal);if(mapInstance){mapInstance.remove();mapInstance=null;}}
  el.themeToggle.addEventListener('click',()=>applyTheme(document.documentElement.classList.contains('dark')?'light':'dark'));
  el.langToggle.addEventListener('click',()=>applyLang(state.lang==='en'?'ru':'en'));
  el.film.addEventListener('input',()=>{const custom=!Object.keys(presetFilmTypes).includes(el.film.value)&&el.film.value.trim()!=='';el.customFramesWrap.classList.toggle('hidden',!custom);el.frames.required=custom;});
  el.geoDefaultToggle.addEventListener('change',()=>{state.geoDefault=el.geoDefaultToggle.checked;saveSettings();showToast(t().updated);});
  el.geoDecimals.addEventListener('change',()=>{state.geoDecimals=parseInt(el.geoDecimals.value,10);saveSettings();showToast(t().updated);});
  el.form.addEventListener('submit',e=>{e.preventDefault();const camera=el.camera.value.trim(),lens=el.lens.value.trim(),filmValue=el.film.value.trim();let filmDetails;if(Object.keys(presetFilmTypes).includes(filmValue))filmDetails=presetFilmTypes[filmValue];else{const frames=parseInt(el.frames.value,10);if(!frames||frames<1||frames>MAX_FRAMES){alert(t().invalidFrames);return;}filmDetails={name:filmValue,format:'Custom',frames};if(!state.customFilmStocks.includes(filmValue)){state.customFilmStocks.push(filmValue);localStorage.setItem('customFilmStocks',JSON.stringify(state.customFilmStocks));populateFilmDatalist();}}localStorage.setItem('savedCamera',camera);localStorage.setItem('savedLens',lens);startNewRoll(camera,lens,filmDetails);el.film.value='';el.customFramesWrap.classList.add('hidden');el.frames.required=false;el.frames.value='';});
  el.viewRolls.addEventListener('click',()=>{renderSavedRolls();showPage('review-screen');});el.backFromReview.addEventListener('click',()=>showPage('welcome-screen'));
  el.filterSearch.addEventListener('input',debounce(renderSavedRolls,200));el.filterFormat.addEventListener('change',renderSavedRolls);el.filterRefs.addEventListener('change',renderSavedRolls);el.filterGeo.addEventListener('change',renderSavedRolls);
  el.exportAllBtn.addEventListener('click',async()=>{try{await exportAllZip();}catch(e){console.error(e);alert(t().zipFail);}});
  el.importZipBtn.addEventListener('click',()=>el.importZipInput.click());el.importZipInput.addEventListener('change',async e=>{const file=e.target.files&&e.target.files[0];if(!file)return;try{await importFromZipFile(file);renderSavedRolls();}catch(err){console.error(err);alert(err.message===t().importTooLarge?err.message:t().importFail);}finally{el.importZipInput.value='';}});
  el.rollsList.addEventListener('click',async e=>{const btn=e.target.closest('button');if(!btn)return;const id=Number(btn.dataset.id),roll=state.savedRolls.find(r=>r.id===id);if(!roll)return;if(btn.classList.contains('edit-roll-btn')){state.currentRoll=roll;state.currentShotIndex=0;updateShootingScreen();showPage('shooting-screen');return;}if(btn.classList.contains('map-roll-btn')){openRollMap(roll);return;}if(btn.classList.contains('delete-roll-btn')){showConfirm(t().delTitle,t().delText,async()=>{try{for(const shot of roll.shots||[]){if(shot.referenceId)await idbDeleteRef(shot.referenceId);}state.savedRolls=state.savedRolls.filter(r=>r.id!==id);if(state.currentRoll&&state.currentRoll.id===id)state.currentRoll=null;persistRolls();renderSavedRolls();}catch(error){console.error(error);alert(t().deleteFail);throw error;}});return;}if(btn.classList.contains('export-txt-btn')){downloadBlob(exportRollTxt(roll),`roll_${roll.filmName.replace(/ /g,'_')}_${roll.id}.txt`);markExported();showToast(t().exported);return;}if(btn.classList.contains('export-csv-btn')){downloadBlob(exportRollCsv(roll),`roll_${roll.filmName.replace(/ /g,'_')}_${roll.id}.csv`);markExported();showToast(t().exported);return;}if(btn.classList.contains('export-zip-btn')){try{downloadBlob(await exportRollZip(roll),`roll_${roll.filmName.replace(/ /g,'_')}_${roll.id}.zip`);markExported();showToast(t().exported);}catch(err){console.error(err);alert(t().zipFail);}}});
  el.modalCancel.addEventListener('click',hideModal);el.mapModalClose.addEventListener('click',closeMapModal);el.mapModal.addEventListener('click',e=>{if(e.target===el.mapModal)closeMapModal();});
  el.prevShotBtn.addEventListener('click',()=>{saveCurrentShotImmediate();if(state.currentShotIndex>0){state.currentShotIndex--;updateShootingScreen();}});
  el.nextShotBtn.addEventListener('click',()=>{saveCurrentShotImmediate();const roll=state.currentRoll;if(!roll)return;if(state.currentShotIndex<roll.totalFrames-1){state.currentShotIndex++;updateShootingScreen();}else showConfirm(t().finishTitle,t().finishText,()=>{saveCurrentShotImmediate();state.currentRoll=null;showPage('welcome-screen');maybeBackupReminder();});});
  el.finishRollBtn.addEventListener('click',()=>showConfirm(t().finishTitle,t().finishExitText,()=>{saveCurrentShotImmediate();state.currentRoll=null;showPage('welcome-screen');maybeBackupReminder();}));
  el.exitBtn.addEventListener('click',()=>showConfirm(t().exitTitle,t().exitText,()=>{saveCurrentShotImmediate();state.currentRoll=null;showPage('welcome-screen');}));
  el.copyPrevBtn.addEventListener('click',copyPrevShot);el.toggleShotGrid.addEventListener('click',()=>{state.shotGridVisible=!state.shotGridVisible;el.toggleShotGrid.textContent=state.shotGridVisible?t().hide:t().show;updateShootingScreen();});
  el.date.addEventListener('input',saveCurrentShot);el.nowBtn.addEventListener('click',()=>{el.date.value=toDateTimeLocalValue(Date.now());saveCurrentShotImmediate();showToast(t().updated);});
  el.other.addEventListener('input',saveCurrentShot);el.notes.addEventListener('input',saveCurrentShot);el.rollNotes.addEventListener('input',saveCurrentShot);
  el.geoThisShot.addEventListener('change',()=>{const roll=state.currentRoll;if(!roll)return;const shot=roll.shots[state.currentShotIndex];shot.saveGeo=el.geoThisShot.checked;if(!shot.saveGeo)shot.location=null;saveCurrentShotImmediate();updateShootingScreen();showToast(t().updated);});
  el.locBtn.addEventListener('click',getLocationForShot);el.refBtn.addEventListener('click',()=>el.refInput.click());
  el.refInput.addEventListener('change',async e=>{const file=e.target.files&&e.target.files[0];if(!file)return;try{await saveReferenceFromFile(file);}catch(err){console.error(err);}finally{el.refInput.value='';}});el.refRemove.addEventListener('click',removeReference);
  function initSliders(){slider.shutter=setupSlider(el.shutterSlider,SHUTTER_VALUES,el.shutterValue,el.shutterCustomWrap,el.shutterCustom,()=>saveCurrentShot());slider.aperture=setupSlider(el.apertureSlider,APERTURE_VALUES,el.apertureValue,el.apertureCustomWrap,el.apertureCustom,()=>saveCurrentShot());slider.iso=setupSlider(el.isoSlider,ISO_VALUES,el.isoValue,el.isoCustomWrap,el.isoCustom,()=>saveCurrentShot());slider.ev=setupSlider(el.evSlider,EV_VALUES,el.evValue,el.evCustomWrap,el.evCustom,()=>saveCurrentShot());}
  function initFilms(){const stored=safeJsonParse(localStorage.getItem('customFilmStocks'),[]);state.customFilmStocks=Array.isArray(stored)?stored.filter(name=>typeof name==='string'&&name.trim()).slice(0,200):[];populateFilmDatalist();}
  function initSavedCameraLens(){el.camera.value=localStorage.getItem('savedCamera')||'';el.lens.value=localStorage.getItem('savedLens')||'';}
  function initLangTheme(){applyTheme(localStorage.getItem('theme')==='dark'?'dark':'light');const saved=localStorage.getItem('lang'),browser=(navigator.language||'en').toLowerCase();applyLang(saved||(browser.startsWith('ru')?'ru':'en'));}
  function initServiceWorker(){if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
  function safeInit(label,fn){try{fn();}catch(e){console.error(`[init] ${label} failed`,e);}}
  async function init(){safeInit('sliders',initSliders);safeInit('langTheme',initLangTheme);safeInit('settings',loadSettings);safeInit('films',initFilms);safeInit('cameraLens',initSavedCameraLens);safeInit('rolls',loadRolls);safeInit('serviceWorker',initServiceWorker);safeInit('persistStorage',requestPersistentStorage);try{await openDb();}catch(e){console.warn('IndexedDB not available',e);}try{el.geoDefaultToggle.checked=state.geoDefault;el.geoDecimals.value=String(state.geoDecimals);}catch(e){console.warn('defaults UI failed',e);}}
  init();
})();
