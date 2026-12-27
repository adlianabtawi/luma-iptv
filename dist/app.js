function _regenerator() { var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
(() => {
  var SV = {
    "Updating playlist\u2026": "Uppdaterar spellistan\u2026",
    "Loading playlist\u2026": "Laddar spellistan\u2026",
    "Exit Luma IPTV?": "Avsluta Luma IPTV?",
    "Exit": "Avsluta",
    "Cancel": "Avbryt",
    "Press EXIT or HOME on the remote": "Tryck p\xE5 EXIT eller HOME p\xE5 fj\xE4rrkontrollen",
    "Playlist received from your phone: {name}": "Spellista mottagen fr\xE5n mobilen: {name}",
    "Starting\u2026": "Startar\u2026",
    "Timed out": "Tidsgr\xE4ns n\xE5ddes",
    "Could not reach the server (CORS or network error). The service is not running.": "Kunde inte n\xE5 servern (CORS eller n\xE4tverksfel). Tj\xE4nsten \xE4r inte ig\xE5ng.",
    "The server did not respond with valid JSON": "Servern svarade inte med giltig JSON",
    "The video element reported error {code}": "Videoelementet rapporterade fel {code}",
    "Retrying\u2026": "F\xF6rs\xF6ker igen\u2026",
    "Connecting\u2026": "Ansluter\u2026",
    "No picture after {s} s": "Ingen bild efter {s} s",
    "The channel could not be played.": "Kanalen kunde inte spelas.",
    "{lib} is not supported here": "{lib} st\xF6ds inte h\xE4r",
    "Unexpected response from the Xtream server": "Ov\xE4ntat svar fr\xE5n Xtream-servern",
    "Wrong username or password": "Fel anv\xE4ndarnamn eller l\xF6senord",
    "The account is not active ({status})": "Kontot \xE4r inte aktivt ({status})",
    "Channel {n}": "Kanal {n}",
    "The file does not look like an M3U playlist": "Filen ser inte ut som en M3U-spellista",
    "The playlist contains no channels": "Spellistan inneh\xE5ller inga kanaler",
    "All channels": "Alla kanaler",
    "Favorites": "Favoriter",
    "Recently watched": "Senast sedda",
    "Removed from favorites: {name}": "Borttagen fr\xE5n favoriter: {name}",
    "Added to favorites: {name}": "Tillagd i favoriter: {name}",
    "Recently watched has been cleared": "Senast sedda har rensats",
    "Other": "\xD6vrigt",
    "No EPG source set": "Ingen EPG-k\xE4lla angiven",
    "No programmes found": "Inga program hittades",
    "Unknown error": "Ok\xE4nt fel",
    "Today": "Idag",
    "Tomorrow": "Imorgon",
    "Yesterday": "Ig\xE5r",
    "Could not load {file}": "Kunde inte ladda {file}",
    "Paused": "Pausad",
    "{n} min left": "{n} min kvar",
    "No programme information": "Ingen programinformation",
    "Next": "Sedan",
    "switch group": "byt grupp",
    "Play \xB7 OK again = full screen": "Spela \xB7 OK igen = helsk\xE4rm",
    "Favorite": "Favorit",
    "Search": "S\xF6k",
    "Groups": "Grupper",
    "Settings": "Inst\xE4llningar",
    "Hold OK": "H\xE5ll OK",
    "Channel menu": "Kanalmeny",
    "Loading TV guide\u2026": "Laddar programguide\u2026",
    "TV guide: {error}": "Programguide: {error}",
    "No TV guide (add an EPG URL in settings)": "Ingen programguide (l\xE4gg till EPG-adress i inst\xE4llningar)",
    "Untitled": "Utan titel",
    "NOW": "NU",
    "{n} min": "{n} min",
    "Loading programme information\u2026": "H\xE4mtar programinformation\u2026",
    "No favorites yet. Select a channel and press the red button.": "Inga favoriter \xE4n. Markera en kanal och tryck p\xE5 den r\xF6da knappen.",
    "You have not watched any channels yet.": "Du har inte tittat p\xE5 n\xE5gra kanaler \xE4n.",
    "This group is empty.": "Gruppen \xE4r tom.",
    "Clear the list": "Rensa listan",
    "Play in full screen": "Spela i helsk\xE4rm",
    "Remove from favorites": "Ta bort fr\xE5n favoriter",
    "Add to favorites": "L\xE4gg till i favoriter",
    "Remove from group \u201C{group}\u201D": "Ta bort fr\xE5n gruppen \u201D{group}\u201D",
    "The channel was removed. Put it back under Settings \u2192 Edit groups.": "Kanalen \xE4r borttagen. L\xE4gg tillbaka den under Inst\xE4llningar \u2192 Redigera grupper.",
    "Go to group \u201C{group}\u201D": "G\xE5 till gruppen \u201D{group}\u201D",
    "Edit group \u201C{group}\u201D\u2026": "Redigera gruppen \u201D{group}\u201D\u2026",
    "Channel: {n}": "Kanal: {n}",
    "Save": "Spara",
    "Press OK to type.": "Tryck OK f\xF6r att skriva.",
    "Choose with left/right.": "V\xE4lj med v\xE4nster/h\xF6ger.",
    "Type": "Typ",
    "M3U link": "M3U-l\xE4nk",
    "Name": "Namn",
    "My playlist": "Min spellista",
    "M3U URL": "M3U-adress",
    "Username": "Anv\xE4ndarnamn",
    "Password": "L\xF6senord",
    "EPG URL (optional)": "EPG-adress (valfritt)",
    "Leave empty to use the playlist\u2019s own": "L\xE4mna tomt f\xF6r att anv\xE4nda spellistans egen",
    "XMLTV URL (.xml or .xml.gz). Separate several URLs with commas. Leave empty to use the URL in the playlist or the Xtream server\u2019s EPG.": "XMLTV-adress (.xml eller .xml.gz). Flera adresser kan skiljas med kommatecken. L\xE4mna tomt f\xF6r att anv\xE4nda adressen i spellistan eller Xtream-serverns EPG.",
    "The M3U URL must start with http:// or https://": "M3U-adressen m\xE5ste b\xF6rja med http:// eller https://",
    "Enter the server address": "Ange serveradressen",
    "Enter the username": "Ange anv\xE4ndarnamn",
    "Playlist": "Spellista",
    "Edit playlist": "Redigera spellista",
    "Add playlist": "L\xE4gg till spellista",
    "Use this playlist": "Anv\xE4nd den h\xE4r spellistan",
    "Refresh now": "Uppdatera nu",
    "Edit": "Redigera",
    "Delete": "Ta bort",
    "Delete {name}?": "Ta bort {name}?",
    "Favorites and history for this playlist are deleted too.": "Favoriter och historik f\xF6r spellistan tas ocks\xE5 bort.",
    "Add from your phone": "L\xE4gg till fr\xE5n mobilen",
    "Scan the code with your phone (on the same Wi-Fi as the TV) and paste your playlist there.": "Skanna koden med mobilen (samma wifi som TV:n) och klistra in din spellista d\xE4r.",
    "The phone page could not be started on the TV. Use the remote instead.": "Mobilsidan kunde inte startas p\xE5 TV:n. Anv\xE4nd fj\xE4rrkontrollen i st\xE4llet.",
    "The Luma service on the TV is not running, so the phone page is not available. Restart the app from TizenBrew.": "Luma-tj\xE4nsten p\xE5 TV:n \xE4r inte ig\xE5ng, s\xE5 mobilsidan \xE4r inte tillg\xE4nglig. Starta om appen fr\xE5n TizenBrew.",
    "Automatic": "Automatisk",
    "TV built-in": "TV:ns inbyggda",
    "Preview": "F\xF6rhandsvisning",
    "Full screen": "Helsk\xE4rm",
    "None": "Ingen",
    "Loading\u2026": "Laddar\u2026",
    "{n} programmes": "{n} program",
    "Ready": "Klar",
    "Error: {error}": "Fel: {error}",
    "No source": "Ingen k\xE4lla",
    "Rename group": "Byt namn p\xE5 grupp",
    "New name": "Nytt namn",
    "Original name: {name}. Leave empty to go back to the original name.": "Originalnamn: {name}. L\xE4mna tomt f\xF6r att \xE5terg\xE5 till originalnamnet.",
    "The group is now called {name}": "Gruppen heter nu {name}",
    "Edit groups": "Redigera grupper",
    "Channels in {group}": "Kanaler i {group}",
    "{n} of {total} channels shown": "{n} av {total} kanaler visas",
    "Removed": "Borttagen",
    "Shown": "Visas",
    "OK to remove the channel from the group or put it back.": "OK f\xF6r att ta bort kanalen fr\xE5n gruppen eller l\xE4gga tillbaka den.",
    "Rename": "Byt namn",
    "Remove or restore channels": "Ta bort eller l\xE4gg tillbaka kanaler",
    "Move group": "Flytta gruppen",
    "Show group again": "Visa gruppen igen",
    "Hide group": "D\xF6lj gruppen",
    "Restore original name ({name})": "\xC5terst\xE4ll originalnamnet ({name})",
    "Hidden": "Dold",
    "{n} channels": "{n} kanaler",
    "{n} removed": "{n} borttagna",
    "Restore original order": "\xC5terst\xE4ll ursprunglig ordning",
    "Move the group with up/down. Press OK or Back when you are done.": "Flytta gruppen med upp/ner. Tryck OK eller Tillbaka n\xE4r du \xE4r klar.",
    "OK to rename, remove channels, move or hide the group. The order and names apply to the guide and the channel list.": "OK f\xF6r att byta namn, ta bort kanaler, flytta eller d\xF6lja gruppen. Ordningen och namnen g\xE4ller i guiden och kanallistan.",
    "The order has been saved": "Ordningen har sparats",
    "Restore the order?": "\xC5terst\xE4ll ordningen?",
    "The groups are sorted as in the playlist. Names and removed channels are kept.": "Grupperna sorteras som i spellistan. Namn och borttagna kanaler beh\xE5lls.",
    "Restore": "\xC5terst\xE4ll",
    "Playlists": "Spellistor",
    "The playlist in use. OK to refresh, edit or delete.": "Spellistan som anv\xE4nds nu. OK f\xF6r att uppdatera, redigera eller ta bort.",
    "OK to switch to this playlist.": "OK f\xF6r att byta till den h\xE4r spellistan.",
    "M3U link or Xtream Codes account.": "M3U-l\xE4nk eller Xtream Codes-konto.",
    "Shows a QR code. Fill in the details on your phone instead of with the remote.": "Visar en QR-kod. Fyll i uppgifterna p\xE5 mobilen i st\xE4llet f\xF6r med fj\xE4rrkontrollen.",
    "TV guide (EPG)": "Programguide (EPG)",
    "Status": "Status",
    "OK to reload the TV guide now.": "OK f\xF6r att ladda om programguiden nu.",
    "Reloading the TV guide": "Programguiden laddas om",
    "Time shift": "Tidsf\xF6rskjutning",
    "If the programme times are wrong, you can shift them here.": "Om programtiderna inte st\xE4mmer med verkligheten kan du flytta dem h\xE4r.",
    "Days ahead": "Dagar fram\xE5t",
    "1 day": "1 dag",
    "{n} days": "{n} dagar",
    "More days use more memory on the TV. Start with 2.": "Fler dagar tar mer minne p\xE5 TV:n. B\xF6rja med 2.",
    "Playback": "Uppspelning",
    "Player engine": "Spelarmotor",
    "Automatic tries the TV\u2019s built-in player first and switches to HLS.js or mpegts.js if the channel does not start.": "Automatisk provar TV:ns inbyggda spelare f\xF6rst och byter till HLS.js eller mpegts.js om kanalen inte startar.",
    "Xtream format": "Xtream-format",
    "HLS works best with the TV\u2019s built-in player. Try MPEG-TS if your provider does not support HLS.": "HLS fungerar b\xE4st med TV:ns inbyggda spelare. Prova MPEG-TS om din leverant\xF6r inte st\xF6der HLS.",
    "On start": "Vid start",
    "What happens with the last watched channel when the app starts.": "Vad som h\xE4nder med senast sedda kanal n\xE4r appen startar.",
    "Default": "Standard",
    "Some providers require a specific User-Agent. Used when streams and playlists are loaded through the service.": "Vissa leverant\xF6rer kr\xE4ver en viss User-Agent. Anv\xE4nds n\xE4r str\xF6mmar och spellistor h\xE4mtas via tj\xE4nsten.",
    "Leave empty for the default.": "L\xE4mna tomt f\xF6r standard.",
    "Appearance": "Utseende",
    "Language": "Spr\xE5k",
    "The language of the app. The app restarts when you change it.": "Appens spr\xE5k. Appen startar om n\xE4r du byter.",
    "Show channel numbers": "Visa kanalnummer",
    "On": "P\xE5",
    "Off": "Av",
    "Off: the app does not save which channels you watch, the list is cleared and the Recently watched group is not shown.": "Av: appen sparar inte vilka kanaler du tittar p\xE5, listan t\xF6ms och gruppen Senast sedda visas inte.",
    "Turn off Recently watched?": "St\xE4ng av Senast sedda?",
    "The list is cleared and no channels are saved until you turn it on again.": "Listan t\xF6ms och inga kanaler sparas f\xF6rr\xE4n du s\xE4tter p\xE5 det igen.",
    "Turn off": "St\xE4ng av",
    "Clear recently watched": "Rensa senast sedda",
    "Empties the Recently watched list for this playlist. Favorites are not affected.": "T\xF6mmer listan Senast sedda f\xF6r den h\xE4r spellistan. Favoriterna p\xE5verkas inte.",
    "Clear recently watched?": "Rensa senast sedda?",
    "Favorites are not affected.": "Favoriterna p\xE5verkas inte.",
    "Clear": "Rensa",
    "{n} groups": "{n} grupper",
    "Rename groups, change their order, hide groups and remove channels from a group.": "Byt namn p\xE5 grupper, \xE4ndra ordningen, d\xF6lj grupper och ta bort kanaler fr\xE5n en grupp.",
    "About": "Om",
    "Free IPTV player for TizenBrew. The app contains no channels \u2013 you use your own playlist.": "Gratis IPTV-spelare f\xF6r TizenBrew. Appen inneh\xE5ller inga kanaler \u2013 du anv\xE4nder din egen spellista.",
    "Service on the TV": "Tj\xE4nst p\xE5 TV:n",
    "Running (v{v})": "Ig\xE5ng (v{v})",
    "Not running": "Inte ig\xE5ng",
    "The service loads playlists and EPG for the app and makes the phone page possible. If it is not running: restart the app from TizenBrew.": "Tj\xE4nsten h\xE4mtar spellistor och EPG \xE5t appen och g\xF6r mobilsidan m\xF6jlig. Om den inte \xE4r ig\xE5ng: starta om appen fr\xE5n TizenBrew.",
    "Phone page": "Mobilsida",
    "Search channel": "S\xF6k kanal",
    "Type a channel name\u2026": "Skriv kanalnamn\u2026",
    "{n} results": "{n} tr\xE4ffar",
    "Free IPTV player for your Samsung TV. Add your own playlist to get started \u2013 the app contains no channels.": "Gratis IPTV-spelare f\xF6r din Samsung-TV. L\xE4gg till din egen spellista f\xF6r att komma ig\xE5ng \u2013 appen inneh\xE5ller inga kanaler.",
    "The playlist \u201C{name}\u201D could not be loaded: {error}": "Spellistan \u201D{name}\u201D kunde inte laddas: {error}",
    "Try again": "F\xF6rs\xF6k igen",
    "Edit the playlist": "Redigera spellistan",
    "Add M3U link": "L\xE4gg till M3U-l\xE4nk",
    "Add Xtream Codes": "L\xE4gg till Xtream Codes"
  };
  var AR = {
    "Updating playlist\u2026": "\u062C\u0627\u0631\u064D \u062A\u062D\u062F\u064A\u062B \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u0634\u063A\u064A\u0644\u2026",
    "Loading playlist\u2026": "\u062C\u0627\u0631\u064D \u062A\u062D\u0645\u064A\u0644 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u0634\u063A\u064A\u0644\u2026",
    "Exit Luma IPTV?": "\u0647\u0644 \u062A\u0631\u064A\u062F \u0627\u0644\u062E\u0631\u0648\u062C \u0645\u0646 Luma IPTV\u061F",
    "Exit": "\u062E\u0631\u0648\u062C",
    "Cancel": "\u0625\u0644\u063A\u0627\u0621",
    "Press EXIT or HOME on the remote": "\u0627\u0636\u063A\u0637 EXIT \u0623\u0648 HOME \u0639\u0644\u0649 \u062C\u0647\u0627\u0632 \u0627\u0644\u062A\u062D\u0643\u0645",
    "Playlist received from your phone: {name}": "\u062A\u0645 \u0627\u0633\u062A\u0644\u0627\u0645 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u0634\u063A\u064A\u0644 \u0645\u0646 \u0627\u0644\u0647\u0627\u062A\u0641: {name}",
    "Starting\u2026": "\u062C\u0627\u0631\u064D \u0627\u0644\u062A\u0634\u063A\u064A\u0644\u2026",
    "Timed out": "\u0627\u0646\u062A\u0647\u062A \u0645\u0647\u0644\u0629 \u0627\u0644\u0627\u062A\u0635\u0627\u0644",
    "Could not reach the server (CORS or network error). The service is not running.": "\u062A\u0639\u0630\u0651\u0631 \u0627\u0644\u0648\u0635\u0648\u0644 \u0625\u0644\u0649 \u0627\u0644\u062E\u0627\u062F\u0645 (\u062E\u0637\u0623 CORS \u0623\u0648 \u062E\u0637\u0623 \u0641\u064A \u0627\u0644\u0634\u0628\u0643\u0629). \u0627\u0644\u062E\u062F\u0645\u0629 \u0644\u0627 \u062A\u0639\u0645\u0644.",
    "The server did not respond with valid JSON": "\u0644\u0645 \u064A\u064F\u0631\u0633\u0644 \u0627\u0644\u062E\u0627\u062F\u0645 \u0627\u0633\u062A\u062C\u0627\u0628\u0629 JSON \u0635\u0627\u0644\u062D\u0629",
    "The video element reported error {code}": "\u0623\u0628\u0644\u063A \u0645\u0634\u063A\u0651\u0644 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0639\u0646 \u0627\u0644\u062E\u0637\u0623 {code}",
    "Retrying\u2026": "\u062C\u0627\u0631\u064D \u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629\u2026",
    "Connecting\u2026": "\u062C\u0627\u0631\u064D \u0627\u0644\u0627\u062A\u0635\u0627\u0644\u2026",
    "No picture after {s} s": "\u0644\u0627 \u062A\u0648\u062C\u062F \u0635\u0648\u0631\u0629 \u0628\u0639\u062F {s} \u062B\u0627\u0646\u064A\u0629",
    "The channel could not be played.": "\u062A\u0639\u0630\u0651\u0631 \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0642\u0646\u0627\u0629.",
    "{lib} is not supported here": "{lib} \u063A\u064A\u0631 \u0645\u062F\u0639\u0648\u0645 \u0647\u0646\u0627",
    "Unexpected response from the Xtream server": "\u0627\u0633\u062A\u062C\u0627\u0628\u0629 \u063A\u064A\u0631 \u0645\u062A\u0648\u0642\u0639\u0629 \u0645\u0646 \u062E\u0627\u062F\u0645 Xtream",
    "Wrong username or password": "\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0623\u0648 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D\u0629",
    "The account is not active ({status})": "\u0627\u0644\u062D\u0633\u0627\u0628 \u063A\u064A\u0631 \u0646\u0634\u0637 ({status})",
    "Channel {n}": "\u0642\u0646\u0627\u0629 {n}",
    "The file does not look like an M3U playlist": "\u0644\u0627 \u064A\u0628\u062F\u0648 \u0623\u0646 \u0627\u0644\u0645\u0644\u0641 \u0642\u0627\u0626\u0645\u0629 \u062A\u0634\u063A\u064A\u0644 M3U",
    "The playlist contains no channels": "\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u0634\u063A\u064A\u0644 \u0644\u0627 \u062A\u062D\u062A\u0648\u064A \u0639\u0644\u0649 \u0642\u0646\u0648\u0627\u062A",
    "All channels": "\u0643\u0644 \u0627\u0644\u0642\u0646\u0648\u0627\u062A",
    "Favorites": "\u0627\u0644\u0645\u0641\u0636\u0644\u0629",
    "Recently watched": "\u0634\u0648\u0647\u062F\u062A \u0645\u0624\u062E\u0631\u064B\u0627",
    "Removed from favorites: {name}": "\u0623\u064F\u0632\u064A\u0644\u062A \u0645\u0646 \u0627\u0644\u0645\u0641\u0636\u0644\u0629: {name}",
    "Added to favorites: {name}": "\u0623\u064F\u0636\u064A\u0641\u062A \u0625\u0644\u0649 \u0627\u0644\u0645\u0641\u0636\u0644\u0629: {name}",
    "Recently watched has been cleared": "\u062A\u0645 \u0645\u0633\u062D \u0642\u0627\u0626\u0645\u0629 \u0645\u0627 \u0634\u0648\u0647\u062F \u0645\u0624\u062E\u0631\u064B\u0627",
    "Other": "\u0623\u062E\u0631\u0649",
    "No EPG source set": "\u0644\u0645 \u064A\u064F\u062D\u062F\u064E\u0651\u062F \u0645\u0635\u062F\u0631 \u0644\u062F\u0644\u064A\u0644 \u0627\u0644\u0628\u0631\u0627\u0645\u062C",
    "No programmes found": "\u0644\u0645 \u064A\u064F\u0639\u062B\u0631 \u0639\u0644\u0649 \u0628\u0631\u0627\u0645\u062C",
    "Unknown error": "\u062E\u0637\u0623 \u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0641",
    "Today": "\u0627\u0644\u064A\u0648\u0645",
    "Tomorrow": "\u063A\u062F\u064B\u0627",
    "Yesterday": "\u0623\u0645\u0633",
    "Could not load {file}": "\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 {file}",
    "Paused": "\u0645\u062A\u0648\u0642\u0641 \u0645\u0624\u0642\u062A\u064B\u0627",
    "{n} min left": "\u0645\u062A\u0628\u0642\u064D\u0651 {n} \u062F\u0642\u064A\u0642\u0629",
    "No programme information": "\u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0639\u0646 \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C",
    "Next": "\u0627\u0644\u062A\u0627\u0644\u064A",
    "switch group": "\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629",
    "Play \xB7 OK again = full screen": "\u062A\u0634\u063A\u064A\u0644 \xB7 OK \u0645\u0631\u0629 \u0623\u062E\u0631\u0649 = \u0645\u0644\u0621 \u0627\u0644\u0634\u0627\u0634\u0629",
    "Favorite": "\u0645\u0641\u0636\u0644\u0629",
    "Search": "\u0628\u062D\u062B",
    "Groups": "\u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0627\u062A",
    "Settings": "\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A",
    "Hold OK": "\u0627\u0636\u063A\u0637 \u0645\u0637\u0648\u0644\u064B\u0627 \u0639\u0644\u0649 OK",
    "Channel menu": "\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0642\u0646\u0627\u0629",
    "Loading TV guide\u2026": "\u062C\u0627\u0631\u064D \u062A\u062D\u0645\u064A\u0644 \u062F\u0644\u064A\u0644 \u0627\u0644\u0628\u0631\u0627\u0645\u062C\u2026",
    "TV guide: {error}": "\u062F\u0644\u064A\u0644 \u0627\u0644\u0628\u0631\u0627\u0645\u062C: {error}",
    "No TV guide (add an EPG URL in settings)": "\u0644\u0627 \u064A\u0648\u062C\u062F \u062F\u0644\u064A\u0644 \u0628\u0631\u0627\u0645\u062C (\u0623\u0636\u0641 \u0631\u0627\u0628\u0637 EPG \u0641\u064A \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A)",
    "Untitled": "\u0628\u0644\u0627 \u0639\u0646\u0648\u0627\u0646",
    "NOW": "\u0627\u0644\u0622\u0646",
    "{n} min": "{n} \u062F\u0642\u064A\u0642\u0629",
    "Loading programme information\u2026": "\u062C\u0627\u0631\u064D \u062A\u062D\u0645\u064A\u0644 \u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u2026",
    "No favorites yet. Select a channel and press the red button.": "\u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u0641\u0636\u0644\u0629 \u0628\u0639\u062F. \u0627\u062E\u062A\u0631 \u0642\u0646\u0627\u0629 \u0648\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0627\u0644\u0632\u0631 \u0627\u0644\u0623\u062D\u0645\u0631.",
    "You have not watched any channels yet.": "\u0644\u0645 \u062A\u0634\u0627\u0647\u062F \u0623\u064A \u0642\u0646\u0627\u0629 \u0628\u0639\u062F.",
    "This group is empty.": "\u0647\u0630\u0647 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0641\u0627\u0631\u063A\u0629.",
    "Clear the list": "\u0645\u0633\u062D \u0627\u0644\u0642\u0627\u0626\u0645\u0629",
    "Play in full screen": "\u062A\u0634\u063A\u064A\u0644 \u0628\u0645\u0644\u0621 \u0627\u0644\u0634\u0627\u0634\u0629",
    "Remove from favorites": "\u0625\u0632\u0627\u0644\u0629 \u0645\u0646 \u0627\u0644\u0645\u0641\u0636\u0644\u0629",
    "Add to favorites": "\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u0641\u0636\u0644\u0629",
    "Remove from group \u201C{group}\u201D": "\u0625\u0632\u0627\u0644\u0629 \u0645\u0646 \u0645\u062C\u0645\u0648\u0639\u0629 \xAB{group}\xBB",
    "The channel was removed. Put it back under Settings \u2192 Edit groups.": "\u0623\u064F\u0632\u064A\u0644\u062A \u0627\u0644\u0642\u0646\u0627\u0629. \u064A\u0645\u0643\u0646\u0643 \u0625\u0639\u0627\u062F\u062A\u0647\u0627 \u0645\u0646 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u2190 \u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0627\u062A.",
    "Go to group \u201C{group}\u201D": "\u0627\u0644\u0627\u0646\u062A\u0642\u0627\u0644 \u0625\u0644\u0649 \u0645\u062C\u0645\u0648\u0639\u0629 \xAB{group}\xBB",
    "Edit group \u201C{group}\u201D\u2026": "\u062A\u0639\u062F\u064A\u0644 \u0645\u062C\u0645\u0648\u0639\u0629 \xAB{group}\xBB\u2026",
    "Channel: {n}": "\u0627\u0644\u0642\u0646\u0627\u0629: {n}",
    "Save": "\u062D\u0641\u0638",
    "Press OK to type.": "\u0627\u0636\u063A\u0637 OK \u0644\u0644\u0643\u062A\u0627\u0628\u0629.",
    "Choose with left/right.": "\u0627\u062E\u062A\u0631 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u064A\u0633\u0627\u0631/\u0627\u0644\u064A\u0645\u064A\u0646.",
    "Type": "\u0627\u0644\u0646\u0648\u0639",
    "M3U link": "\u0631\u0627\u0628\u0637 M3U",
    "Name": "\u0627\u0644\u0627\u0633\u0645",
    "My playlist": "\u0642\u0627\u0626\u0645\u062A\u064A",
    "M3U URL": "\u0631\u0627\u0628\u0637 M3U",
    "Username": "\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645",
    "Password": "\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631",
    "EPG URL (optional)": "\u0631\u0627\u0628\u0637 EPG (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)",
    "Leave empty to use the playlist\u2019s own": "\u0627\u062A\u0631\u0643\u0647 \u0641\u0627\u0631\u063A\u064B\u0627 \u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0631\u0627\u0628\u0637 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u0634\u063A\u064A\u0644",
    "XMLTV URL (.xml or .xml.gz). Separate several URLs with commas. Leave empty to use the URL in the playlist or the Xtream server\u2019s EPG.": "\u0631\u0627\u0628\u0637 XMLTV (\u200E.xml \u0623\u0648 \u200E.xml.gz). \u0627\u0641\u0635\u0644 \u0628\u064A\u0646 \u0639\u062F\u0629 \u0631\u0648\u0627\u0628\u0637 \u0628\u0641\u0648\u0627\u0635\u0644. \u0627\u062A\u0631\u0643\u0647 \u0641\u0627\u0631\u063A\u064B\u0627 \u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u0631\u0627\u0628\u0637 \u0627\u0644\u0645\u0648\u062C\u0648\u062F \u0641\u064A \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u0634\u063A\u064A\u0644 \u0623\u0648 \u062F\u0644\u064A\u0644 \u062E\u0627\u062F\u0645 Xtream.",
    "The M3U URL must start with http:// or https://": "\u064A\u062C\u0628 \u0623\u0646 \u064A\u0628\u062F\u0623 \u0631\u0627\u0628\u0637 M3U \u0628\u0640 http:// \u0623\u0648 https://",
    "Enter the server address": "\u0623\u062F\u062E\u0644 \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062E\u0627\u062F\u0645",
    "Enter the username": "\u0623\u062F\u062E\u0644 \u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645",
    "Playlist": "\u0642\u0627\u0626\u0645\u0629 \u062A\u0634\u063A\u064A\u0644",
    "Edit playlist": "\u062A\u0639\u062F\u064A\u0644 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u0634\u063A\u064A\u0644",
    "Add playlist": "\u0625\u0636\u0627\u0641\u0629 \u0642\u0627\u0626\u0645\u0629 \u062A\u0634\u063A\u064A\u0644",
    "Use this playlist": "\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0647\u0630\u0647 \u0627\u0644\u0642\u0627\u0626\u0645\u0629",
    "Refresh now": "\u062A\u062D\u062F\u064A\u062B \u0627\u0644\u0622\u0646",
    "Edit": "\u062A\u0639\u062F\u064A\u0644",
    "Delete": "\u062D\u0630\u0641",
    "Delete {name}?": "\u062D\u0630\u0641 {name}\u061F",
    "Favorites and history for this playlist are deleted too.": "\u0633\u062A\u064F\u062D\u0630\u0641 \u0623\u064A\u0636\u064B\u0627 \u0627\u0644\u0645\u0641\u0636\u0644\u0629 \u0648\u0633\u062C\u0644 \u0627\u0644\u0645\u0634\u0627\u0647\u062F\u0629 \u0627\u0644\u062E\u0627\u0635\u0627\u0646 \u0628\u0647\u0630\u0647 \u0627\u0644\u0642\u0627\u0626\u0645\u0629.",
    "Add from your phone": "\u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0645\u0646 \u0627\u0644\u0647\u0627\u062A\u0641",
    "Scan the code with your phone (on the same Wi-Fi as the TV) and paste your playlist there.": "\u0627\u0645\u0633\u062D \u0627\u0644\u0631\u0645\u0632 \u0628\u0647\u0627\u062A\u0641\u0643 (\u0639\u0644\u0649 \u0634\u0628\u0643\u0629 Wi-Fi \u0646\u0641\u0633\u0647\u0627 \u0627\u0644\u062A\u064A \u064A\u062A\u0635\u0644 \u0628\u0647\u0627 \u0627\u0644\u062A\u0644\u0641\u0627\u0632) \u0648\u0627\u0644\u0635\u0642 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u0634\u063A\u064A\u0644 \u0647\u0646\u0627\u0643.",
    "The phone page could not be started on the TV. Use the remote instead.": "\u062A\u0639\u0630\u0651\u0631 \u062A\u0634\u063A\u064A\u0644 \u0635\u0641\u062D\u0629 \u0627\u0644\u0647\u0627\u062A\u0641 \u0639\u0644\u0649 \u0627\u0644\u062A\u0644\u0641\u0627\u0632. \u0627\u0633\u062A\u062E\u062F\u0645 \u062C\u0647\u0627\u0632 \u0627\u0644\u062A\u062D\u0643\u0645 \u0628\u062F\u0644\u064B\u0627 \u0645\u0646 \u0630\u0644\u0643.",
    "The Luma service on the TV is not running, so the phone page is not available. Restart the app from TizenBrew.": "\u062E\u062F\u0645\u0629 Luma \u0639\u0644\u0649 \u0627\u0644\u062A\u0644\u0641\u0627\u0632 \u0644\u0627 \u062A\u0639\u0645\u0644\u060C \u0644\u0630\u0627 \u0635\u0641\u062D\u0629 \u0627\u0644\u0647\u0627\u062A\u0641 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629. \u0623\u0639\u062F \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0645\u0646 TizenBrew.",
    "Automatic": "\u062A\u0644\u0642\u0627\u0626\u064A",
    "TV built-in": "\u0645\u0634\u063A\u0651\u0644 \u0627\u0644\u062A\u0644\u0641\u0627\u0632",
    "Preview": "\u0645\u0639\u0627\u064A\u0646\u0629",
    "Full screen": "\u0645\u0644\u0621 \u0627\u0644\u0634\u0627\u0634\u0629",
    "None": "\u0644\u0627 \u0634\u064A\u0621",
    "Loading\u2026": "\u062C\u0627\u0631\u064D \u0627\u0644\u062A\u062D\u0645\u064A\u0644\u2026",
    "{n} programmes": "{n} \u0628\u0631\u0646\u0627\u0645\u062C",
    "Ready": "\u062C\u0627\u0647\u0632",
    "Error: {error}": "\u062E\u0637\u0623: {error}",
    "No source": "\u0644\u0627 \u064A\u0648\u062C\u062F \u0645\u0635\u062F\u0631",
    "Rename group": "\u0625\u0639\u0627\u062F\u0629 \u062A\u0633\u0645\u064A\u0629 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629",
    "New name": "\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u062C\u062F\u064A\u062F",
    "Original name: {name}. Leave empty to go back to the original name.": "\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0623\u0635\u0644\u064A: {name}. \u0627\u062A\u0631\u0643\u0647 \u0641\u0627\u0631\u063A\u064B\u0627 \u0644\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0623\u0635\u0644\u064A.",
    "The group is now called {name}": "\u0623\u0635\u0628\u062D \u0627\u0633\u0645 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 {name}",
    "Edit groups": "\u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0627\u062A",
    "Channels in {group}": "\u0627\u0644\u0642\u0646\u0648\u0627\u062A \u0641\u064A {group}",
    "{n} of {total} channels shown": "\u062A\u064F\u0639\u0631\u0636 {n} \u0645\u0646 {total} \u0642\u0646\u0627\u0629",
    "Removed": "\u0645\u064F\u0632\u0627\u0644\u0629",
    "Shown": "\u0638\u0627\u0647\u0631\u0629",
    "OK to remove the channel from the group or put it back.": "\u0627\u0636\u063A\u0637 OK \u0644\u0625\u0632\u0627\u0644\u0629 \u0627\u0644\u0642\u0646\u0627\u0629 \u0645\u0646 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0623\u0648 \u0625\u0639\u0627\u062F\u062A\u0647\u0627.",
    "Rename": "\u0625\u0639\u0627\u062F\u0629 \u062A\u0633\u0645\u064A\u0629",
    "Remove or restore channels": "\u0625\u0632\u0627\u0644\u0629 \u0627\u0644\u0642\u0646\u0648\u0627\u062A \u0623\u0648 \u0625\u0639\u0627\u062F\u062A\u0647\u0627",
    "Move group": "\u0646\u0642\u0644 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629",
    "Show group again": "\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0645\u062C\u062F\u062F\u064B\u0627",
    "Hide group": "\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629",
    "Restore original name ({name})": "\u0627\u0633\u062A\u0639\u0627\u062F\u0629 \u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0623\u0635\u0644\u064A ({name})",
    "Hidden": "\u0645\u062E\u0641\u064A\u0629",
    "{n} channels": "{n} \u0642\u0646\u0627\u0629",
    "{n} removed": "{n} \u0645\u064F\u0632\u0627\u0644\u0629",
    "Restore original order": "\u0627\u0633\u062A\u0639\u0627\u062F\u0629 \u0627\u0644\u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0623\u0635\u0644\u064A",
    "Move the group with up/down. Press OK or Back when you are done.": "\u0627\u0646\u0642\u0644 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u0623\u0639\u0644\u0649/\u0627\u0644\u0623\u0633\u0641\u0644. \u0627\u0636\u063A\u0637 OK \u0623\u0648 \u0631\u062C\u0648\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0646\u062A\u0647\u0627\u0621.",
    "OK to rename, remove channels, move or hide the group. The order and names apply to the guide and the channel list.": "\u0627\u0636\u063A\u0637 OK \u0644\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u062A\u0633\u0645\u064A\u0629 \u0623\u0648 \u0625\u0632\u0627\u0644\u0629 \u0627\u0644\u0642\u0646\u0648\u0627\u062A \u0623\u0648 \u0646\u0642\u0644 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0623\u0648 \u0625\u062E\u0641\u0627\u0626\u0647\u0627. \u064A\u064F\u0637\u0628\u064E\u0651\u0642 \u0627\u0644\u062A\u0631\u062A\u064A\u0628 \u0648\u0627\u0644\u0623\u0633\u0645\u0627\u0621 \u0639\u0644\u0649 \u0627\u0644\u062F\u0644\u064A\u0644 \u0648\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0642\u0646\u0648\u0627\u062A.",
    "The order has been saved": "\u062A\u0645 \u062D\u0641\u0638 \u0627\u0644\u062A\u0631\u062A\u064A\u0628",
    "Restore the order?": "\u0627\u0633\u062A\u0639\u0627\u062F\u0629 \u0627\u0644\u062A\u0631\u062A\u064A\u0628\u061F",
    "The groups are sorted as in the playlist. Names and removed channels are kept.": "\u0633\u062A\u064F\u0631\u062A\u064E\u0651\u0628 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0627\u062A \u0643\u0645\u0627 \u0641\u064A \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u0634\u063A\u064A\u0644. \u062A\u0628\u0642\u0649 \u0627\u0644\u0623\u0633\u0645\u0627\u0621 \u0648\u0627\u0644\u0642\u0646\u0648\u0627\u062A \u0627\u0644\u0645\u064F\u0632\u0627\u0644\u0629 \u0643\u0645\u0627 \u0647\u064A.",
    "Restore": "\u0627\u0633\u062A\u0639\u0627\u062F\u0629",
    "Playlists": "\u0642\u0648\u0627\u0626\u0645 \u0627\u0644\u062A\u0634\u063A\u064A\u0644",
    "The playlist in use. OK to refresh, edit or delete.": "\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u0629 \u0627\u0644\u0622\u0646. \u0627\u0636\u063A\u0637 OK \u0644\u0644\u062A\u062D\u062F\u064A\u062B \u0623\u0648 \u0627\u0644\u062A\u0639\u062F\u064A\u0644 \u0623\u0648 \u0627\u0644\u062D\u0630\u0641.",
    "OK to switch to this playlist.": "\u0627\u0636\u063A\u0637 OK \u0644\u0644\u0627\u0646\u062A\u0642\u0627\u0644 \u0625\u0644\u0649 \u0647\u0630\u0647 \u0627\u0644\u0642\u0627\u0626\u0645\u0629.",
    "M3U link or Xtream Codes account.": "\u0631\u0627\u0628\u0637 M3U \u0623\u0648 \u062D\u0633\u0627\u0628 Xtream Codes.",
    "Shows a QR code. Fill in the details on your phone instead of with the remote.": "\u064A\u0639\u0631\u0636 \u0631\u0645\u0632 QR. \u0623\u062F\u062E\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0645\u0646 \u0647\u0627\u062A\u0641\u0643 \u0628\u062F\u0644\u064B\u0627 \u0645\u0646 \u062C\u0647\u0627\u0632 \u0627\u0644\u062A\u062D\u0643\u0645.",
    "TV guide (EPG)": "\u062F\u0644\u064A\u0644 \u0627\u0644\u0628\u0631\u0627\u0645\u062C (EPG)",
    "Status": "\u0627\u0644\u062D\u0627\u0644\u0629",
    "OK to reload the TV guide now.": "\u0627\u0636\u063A\u0637 OK \u0644\u0625\u0639\u0627\u062F\u0629 \u062A\u062D\u0645\u064A\u0644 \u062F\u0644\u064A\u0644 \u0627\u0644\u0628\u0631\u0627\u0645\u062C \u0627\u0644\u0622\u0646.",
    "Reloading the TV guide": "\u062C\u0627\u0631\u064D \u0625\u0639\u0627\u062F\u0629 \u062A\u062D\u0645\u064A\u0644 \u062F\u0644\u064A\u0644 \u0627\u0644\u0628\u0631\u0627\u0645\u062C",
    "Time shift": "\u0625\u0632\u0627\u062D\u0629 \u0627\u0644\u0648\u0642\u062A",
    "If the programme times are wrong, you can shift them here.": "\u0625\u0630\u0627 \u0643\u0627\u0646\u062A \u0623\u0648\u0642\u0627\u062A \u0627\u0644\u0628\u0631\u0627\u0645\u062C \u063A\u064A\u0631 \u0635\u062D\u064A\u062D\u0629\u060C \u064A\u0645\u0643\u0646\u0643 \u0625\u0632\u0627\u062D\u062A\u0647\u0627 \u0645\u0646 \u0647\u0646\u0627.",
    "Days ahead": "\u0627\u0644\u0623\u064A\u0627\u0645 \u0627\u0644\u0642\u0627\u062F\u0645\u0629",
    "1 day": "\u064A\u0648\u0645 \u0648\u0627\u062D\u062F",
    "{n} days": "{n} \u0623\u064A\u0627\u0645",
    "More days use more memory on the TV. Start with 2.": "\u0627\u0644\u0623\u064A\u0627\u0645 \u0627\u0644\u0625\u0636\u0627\u0641\u064A\u0629 \u062A\u0633\u062A\u0647\u0644\u0643 \u0630\u0627\u0643\u0631\u0629 \u0623\u0643\u062B\u0631 \u0639\u0644\u0649 \u0627\u0644\u062A\u0644\u0641\u0627\u0632. \u0627\u0628\u062F\u0623 \u0628\u064A\u0648\u0645\u064A\u0646.",
    "Playback": "\u0627\u0644\u062A\u0634\u063A\u064A\u0644",
    "Player engine": "\u0645\u062D\u0631\u0651\u0643 \u0627\u0644\u062A\u0634\u063A\u064A\u0644",
    "Automatic tries the TV\u2019s built-in player first and switches to HLS.js or mpegts.js if the channel does not start.": "\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u062A\u0644\u0642\u0627\u0626\u064A \u064A\u062C\u0631\u0651\u0628 \u0645\u0634\u063A\u0651\u0644 \u0627\u0644\u062A\u0644\u0641\u0627\u0632 \u0623\u0648\u0644\u064B\u0627\u060C \u062B\u0645 \u064A\u0646\u062A\u0642\u0644 \u0625\u0644\u0649 HLS.js \u0623\u0648 mpegts.js \u0625\u0630\u0627 \u0644\u0645 \u062A\u0628\u062F\u0623 \u0627\u0644\u0642\u0646\u0627\u0629.",
    "Xtream format": "\u0635\u064A\u063A\u0629 Xtream",
    "HLS works best with the TV\u2019s built-in player. Try MPEG-TS if your provider does not support HLS.": "\u062A\u0639\u0645\u0644 \u0635\u064A\u063A\u0629 HLS \u0628\u0623\u0641\u0636\u0644 \u0634\u0643\u0644 \u0645\u0639 \u0645\u0634\u063A\u0651\u0644 \u0627\u0644\u062A\u0644\u0641\u0627\u0632. \u062C\u0631\u0651\u0628 MPEG-TS \u0625\u0630\u0627 \u0643\u0627\u0646 \u0645\u0632\u0648\u0651\u062F \u0627\u0644\u062E\u062F\u0645\u0629 \u0644\u0627 \u064A\u062F\u0639\u0645 HLS.",
    "On start": "\u0639\u0646\u062F \u0627\u0644\u062A\u0634\u063A\u064A\u0644",
    "What happens with the last watched channel when the app starts.": "\u0645\u0627 \u064A\u062D\u062F\u062B \u0644\u0622\u062E\u0631 \u0642\u0646\u0627\u0629 \u0634\u0648\u0647\u062F\u062A \u0639\u0646\u062F \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u062A\u0637\u0628\u064A\u0642.",
    "Default": "\u0627\u0641\u062A\u0631\u0627\u0636\u064A",
    "Some providers require a specific User-Agent. Used when streams and playlists are loaded through the service.": "\u0628\u0639\u0636 \u0627\u0644\u0645\u0632\u0648\u0651\u062F\u064A\u0646 \u064A\u0634\u062A\u0631\u0637\u0648\u0646 User-Agent \u0645\u0639\u064A\u0651\u0646\u064B\u0627. \u064A\u064F\u0633\u062A\u062E\u062F\u0645 \u0639\u0646\u062F \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0628\u062B \u0648\u0642\u0648\u0627\u0626\u0645 \u0627\u0644\u062A\u0634\u063A\u064A\u0644 \u0639\u0628\u0631 \u0627\u0644\u062E\u062F\u0645\u0629.",
    "Leave empty for the default.": "\u0627\u062A\u0631\u0643\u0647 \u0641\u0627\u0631\u063A\u064B\u0627 \u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A.",
    "Appearance": "\u0627\u0644\u0645\u0638\u0647\u0631",
    "Language": "\u0627\u0644\u0644\u063A\u0629",
    "The language of the app. The app restarts when you change it.": "\u0644\u063A\u0629 \u0627\u0644\u062A\u0637\u0628\u064A\u0642. \u064A\u064F\u0639\u0627\u062F \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0639\u0646\u062F \u062A\u063A\u064A\u064A\u0631\u0647\u0627.",
    "Show channel numbers": "\u0625\u0638\u0647\u0627\u0631 \u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0642\u0646\u0648\u0627\u062A",
    "On": "\u062A\u0634\u063A\u064A\u0644",
    "Off": "\u0625\u064A\u0642\u0627\u0641",
    "Off: the app does not save which channels you watch, the list is cleared and the Recently watched group is not shown.": "\u0625\u064A\u0642\u0627\u0641: \u0644\u0627 \u064A\u062D\u0641\u0638 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0627\u0644\u0642\u0646\u0648\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0634\u0627\u0647\u062F\u0647\u0627\u060C \u0648\u062A\u064F\u0645\u0633\u062D \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0648\u0644\u0627 \u062A\u0638\u0647\u0631 \u0645\u062C\u0645\u0648\u0639\u0629 \xAB\u0634\u0648\u0647\u062F\u062A \u0645\u0624\u062E\u0631\u064B\u0627\xBB.",
    "Turn off Recently watched?": "\u0625\u064A\u0642\u0627\u0641 \xAB\u0634\u0648\u0647\u062F\u062A \u0645\u0624\u062E\u0631\u064B\u0627\xBB\u061F",
    "The list is cleared and no channels are saved until you turn it on again.": "\u0633\u062A\u064F\u0645\u0633\u062D \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0648\u0644\u0646 \u062A\u064F\u062D\u0641\u0638 \u0623\u064A \u0642\u0646\u0648\u0627\u062A \u062D\u062A\u0649 \u062A\u0639\u064A\u062F \u062A\u0634\u063A\u064A\u0644\u0647\u0627.",
    "Turn off": "\u0625\u064A\u0642\u0627\u0641",
    "Clear recently watched": "\u0645\u0633\u062D \u0645\u0627 \u0634\u0648\u0647\u062F \u0645\u0624\u062E\u0631\u064B\u0627",
    "Empties the Recently watched list for this playlist. Favorites are not affected.": "\u064A\u0645\u0633\u062D \u0642\u0627\u0626\u0645\u0629 \xAB\u0634\u0648\u0647\u062F\u062A \u0645\u0624\u062E\u0631\u064B\u0627\xBB \u0644\u0647\u0630\u0647 \u0627\u0644\u0642\u0627\u0626\u0645\u0629. \u0644\u0627 \u062A\u062A\u0623\u062B\u0631 \u0627\u0644\u0645\u0641\u0636\u0644\u0629.",
    "Clear recently watched?": "\u0645\u0633\u062D \u0645\u0627 \u0634\u0648\u0647\u062F \u0645\u0624\u062E\u0631\u064B\u0627\u061F",
    "Favorites are not affected.": "\u0644\u0627 \u062A\u062A\u0623\u062B\u0631 \u0627\u0644\u0645\u0641\u0636\u0644\u0629.",
    "Clear": "\u0645\u0633\u062D",
    "{n} groups": "{n} \u0645\u062C\u0645\u0648\u0639\u0629",
    "Rename groups, change their order, hide groups and remove channels from a group.": "\u0623\u0639\u062F \u062A\u0633\u0645\u064A\u0629 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0627\u062A \u0648\u063A\u064A\u0651\u0631 \u062A\u0631\u062A\u064A\u0628\u0647\u0627 \u0648\u0623\u062E\u0641\u0650\u0647\u0627 \u0648\u0623\u0632\u0650\u0644 \u0627\u0644\u0642\u0646\u0648\u0627\u062A \u0645\u0646\u0647\u0627.",
    "About": "\u062D\u0648\u0644 \u0627\u0644\u062A\u0637\u0628\u064A\u0642",
    "Free IPTV player for TizenBrew. The app contains no channels \u2013 you use your own playlist.": "\u0645\u0634\u063A\u0651\u0644 IPTV \u0645\u062C\u0627\u0646\u064A \u0644\u0640 TizenBrew. \u0644\u0627 \u064A\u062D\u062A\u0648\u064A \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0639\u0644\u0649 \u0642\u0646\u0648\u0627\u062A\u060C \u0628\u0644 \u062A\u0633\u062A\u062E\u062F\u0645 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u062E\u0627\u0635\u0629 \u0628\u0643.",
    "Service on the TV": "\u0627\u0644\u062E\u062F\u0645\u0629 \u0639\u0644\u0649 \u0627\u0644\u062A\u0644\u0641\u0627\u0632",
    "Running (v{v})": "\u062A\u0639\u0645\u0644 (\u0627\u0644\u0625\u0635\u062F\u0627\u0631 {v})",
    "Not running": "\u0644\u0627 \u062A\u0639\u0645\u0644",
    "The service loads playlists and EPG for the app and makes the phone page possible. If it is not running: restart the app from TizenBrew.": "\u062A\u062D\u0645\u0651\u0644 \u0627\u0644\u062E\u062F\u0645\u0629 \u0642\u0648\u0627\u0626\u0645 \u0627\u0644\u062A\u0634\u063A\u064A\u0644 \u0648\u062F\u0644\u064A\u0644 \u0627\u0644\u0628\u0631\u0627\u0645\u062C \u0644\u0644\u062A\u0637\u0628\u064A\u0642 \u0648\u062A\u062A\u064A\u062D \u0635\u0641\u062D\u0629 \u0627\u0644\u0647\u0627\u062A\u0641. \u0625\u0630\u0627 \u0644\u0645 \u062A\u0643\u0646 \u062A\u0639\u0645\u0644\u060C \u0623\u0639\u062F \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0645\u0646 TizenBrew.",
    "Phone page": "\u0635\u0641\u062D\u0629 \u0627\u0644\u0647\u0627\u062A\u0641",
    "Search channel": "\u0627\u0644\u0628\u062D\u062B \u0639\u0646 \u0642\u0646\u0627\u0629",
    "Type a channel name\u2026": "\u0627\u0643\u062A\u0628 \u0627\u0633\u0645 \u0627\u0644\u0642\u0646\u0627\u0629\u2026",
    "{n} results": "{n} \u0646\u062A\u064A\u062C\u0629",
    "Free IPTV player for your Samsung TV. Add your own playlist to get started \u2013 the app contains no channels.": "\u0645\u0634\u063A\u0651\u0644 IPTV \u0645\u062C\u0627\u0646\u064A \u0644\u062A\u0644\u0641\u0627\u0632 Samsung. \u0623\u0636\u0641 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u062E\u0627\u0635\u0629 \u0628\u0643 \u0644\u0644\u0628\u062F\u0621\u060C \u0641\u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0644\u0627 \u064A\u062D\u062A\u0648\u064A \u0639\u0644\u0649 \u0642\u0646\u0648\u0627\u062A.",
    "The playlist \u201C{name}\u201D could not be loaded: {error}": "\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u0634\u063A\u064A\u0644 \xAB{name}\xBB: {error}",
    "Try again": "\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629",
    "Edit the playlist": "\u062A\u0639\u062F\u064A\u0644 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u0634\u063A\u064A\u0644",
    "Add M3U link": "\u0625\u0636\u0627\u0641\u0629 \u0631\u0627\u0628\u0637 M3U",
    "Add Xtream Codes": "\u0625\u0636\u0627\u0641\u0629 Xtream Codes"
  };
  var LANGUAGES = [["en", "English"], ["sv", "Svenska"], ["ar", "\u0627\u0644\u0639\u0631\u0628\u064A\u0629"]];
  var DICTS = {
    sv: SV,
    ar: AR
  };
  var lang = "en";
  function setLang(code) {
    lang = DICTS[code] || code === "en" ? code : "en";
    var root = document.documentElement;
    root.setAttribute("lang", lang);
    if (document.body) document.body.className = lang === "ar" ? "lang-ar" : "";
  }
  function getLang() {
    return lang;
  }
  try {
    var saved = JSON.parse(localStorage.getItem("luma-iptv.settings") || "{}").lang;
    if (saved) setLang(saved);
  } catch (e) {}
  function t(text, vars) {
    var d = DICTS[lang];
    var s = d && d[text] || text;
    if (vars) {
      s = s.replace(/\{(\w+)\}/g, function (m, k) {
        return vars[k] !== void 0 ? String(vars[k]) : m;
      });
    }
    return s;
  }
  var NAMES = {
    en: {
      days: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    },
    sv: {
      days: ["s\xF6n", "m\xE5n", "tis", "ons", "tor", "fre", "l\xF6r"],
      months: ["jan", "feb", "mar", "apr", "maj", "jun", "jul", "aug", "sep", "okt", "nov", "dec"]
    },
    ar: {
      days: ["\u0627\u0644\u0623\u062D\u062F", "\u0627\u0644\u0625\u062B\u0646\u064A\u0646", "\u0627\u0644\u062B\u0644\u0627\u062B\u0627\u0621", "\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621", "\u0627\u0644\u062E\u0645\u064A\u0633", "\u0627\u0644\u062C\u0645\u0639\u0629", "\u0627\u0644\u0633\u0628\u062A"],
      months: ["\u064A\u0646\u0627\u064A\u0631", "\u0641\u0628\u0631\u0627\u064A\u0631", "\u0645\u0627\u0631\u0633", "\u0623\u0628\u0631\u064A\u0644", "\u0645\u0627\u064A\u0648", "\u064A\u0648\u0646\u064A\u0648", "\u064A\u0648\u0644\u064A\u0648", "\u0623\u063A\u0633\u0637\u0633", "\u0633\u0628\u062A\u0645\u0628\u0631", "\u0623\u0643\u062A\u0648\u0628\u0631", "\u0646\u0648\u0641\u0645\u0628\u0631", "\u062F\u064A\u0633\u0645\u0628\u0631"]
    }
  };
  function dayName(i) {
    return (NAMES[lang] || NAMES.en).days[i];
  }
  function monthName(i) {
    return (NAMES[lang] || NAMES.en).months[i];
  }
  function $(sel, root) {
    return (root || document).querySelector(sel);
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== void 0 && text !== null) e.textContent = text;
    return e;
  }
  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }
  function pad2(n) {
    return n < 10 ? "0" + n : "" + n;
  }
  function hhmm(ms) {
    var d = new Date(ms);
    return pad2(d.getHours()) + ":" + pad2(d.getMinutes());
  }
  function dayLabel(ms) {
    var d = new Date(ms);
    var today = new Date();
    var t0 = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
    var d0 = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    var diff = Math.round((d0 - t0) / 864e5);
    if (diff === 0) return t("Today");
    if (diff === 1) return t("Tomorrow");
    if (diff === -1) return t("Yesterday");
    return dayName(d.getDay()) + " " + d.getDate() + " " + monthName(d.getMonth());
  }
  function fullDate(ms) {
    var d = new Date(ms);
    return dayName(d.getDay()) + " " + d.getDate() + " " + monthName(d.getMonth());
  }
  function clamp(v, a, b) {
    return v < a ? a : v > b ? b : v;
  }
  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }
  function hashStr(s) {
    var h = 5381;
    for (var i = 0; i < s.length; i++) h = (h << 5) + h + s.charCodeAt(i) | 0;
    return (h >>> 0).toString(36);
  }
  function fold(s) {
    return String(s || "").toLowerCase().replace(/[åä]/g, "a").replace(/[ö]/g, "o").replace(/[éèê]/g, "e").replace(/[ü]/g, "u");
  }
  function sleep(ms) {
    return new Promise(function (r) {
      setTimeout(r, ms);
    });
  }
  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.onload = function () {
        resolve();
      };
      s.onerror = function () {
        reject(new Error(t("Could not load {file}", {
          file: src
        })));
      };
      document.head.appendChild(s);
    });
  }
  function logoImg(src, cls) {
    var img = el("img", cls);
    if (src) {
      img.onerror = function () {
        img.style.visibility = "hidden";
      };
      img.src = src;
    } else {
      img.style.visibility = "hidden";
    }
    return img;
  }
  var toastTimer = null;
  function toast(msg, ms) {
    var t2 = $("#toast");
    if (!t2) return;
    t2.textContent = msg;
    t2.className = "show";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      t2.className = "";
    }, ms || 3e3);
  }
  var CODES = {
    37: "left",
    38: "up",
    39: "right",
    40: "down",
    13: "ok",
    10009: "back",
    8: "back",
    27: "back",
    461: "back",
    427: "chup",
    428: "chdown",
    33: "chup",
    34: "chdown",
    403: "red",
    404: "green",
    405: "yellow",
    406: "blue",
    112: "red",
    113: "green",
    114: "yellow",
    115: "blue",
    457: "info",
    73: "info",
    10252: "playpause",
    415: "play",
    19: "pause",
    413: "stop",
    412: "rewind",
    417: "forward",
    10190: "prech",
    10073: "chlist",
    458: "guide",
    65376: "imedone",
    65385: "imecancel"
  };
  function keyName(e) {
    var c = e.keyCode;
    if (c >= 48 && c <= 57) return "digit";
    if (c >= 96 && c <= 105) return "digit";
    return CODES[c] || null;
  }
  var SERVICE = "http://127.0.0.1:18765";
  var net = {
    service: false,
    info: null,
    ua: ""
  };
  function timeoutFetch(url, opts, ms) {
    return new Promise(function (resolve, reject) {
      var done = false;
      var t2 = setTimeout(function () {
        if (!done) {
          done = true;
          reject(new Error(t2("Timed out")));
        }
      }, ms);
      fetch(url, opts).then(function (r) {
        if (done) return;
        done = true;
        clearTimeout(t2);
        resolve(r);
      }, function (e) {
        if (done) return;
        done = true;
        clearTimeout(t2);
        reject(e);
      });
    });
  }
  function detectService(_x) {
    return _detectService.apply(this, arguments);
  }
  function _detectService() {
    _detectService = _asyncToGenerator(_regenerator().m(function _callee(maxWaitMs) {
      var until, r, j, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            until = Date.now() + (maxWaitMs || 0);
          case 1:
            _context.p = 1;
            _context.n = 2;
            return timeoutFetch(SERVICE + "/ping", {}, 1500);
          case 2:
            r = _context.v;
            _context.n = 3;
            return r.json();
          case 3:
            j = _context.v;
            if (!(j && j.ok)) {
              _context.n = 4;
              break;
            }
            net.service = true;
            net.info = j;
            return _context.a(2, true);
          case 4:
            _context.n = 6;
            break;
          case 5:
            _context.p = 5;
            _t = _context.v;
          case 6:
            if (!(Date.now() >= until)) {
              _context.n = 7;
              break;
            }
            return _context.a(3, 9);
          case 7:
            _context.n = 8;
            return sleep(700);
          case 8:
            _context.n = 1;
            break;
          case 9:
            net.service = false;
            return _context.a(2, false);
        }
      }, _callee, null, [[1, 5]]);
    }));
    return _detectService.apply(this, arguments);
  }
  function proxied(url, ua) {
    if (!net.service) return url;
    var u = SERVICE + "/proxy?url=" + encodeURIComponent(url);
    var agent = ua || net.ua;
    if (agent) u += "&ua=" + encodeURIComponent(agent);
    return u;
  }
  function fetchText(_x2, _x3) {
    return _fetchText.apply(this, arguments);
  }
  function _fetchText() {
    _fetchText = _asyncToGenerator(_regenerator().m(function _callee2(url, opts) {
      var target, r, msg, j, _t2, _t3;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.p = _context2.n) {
          case 0:
            opts = opts || {};
            target = net.service ? proxied(url, opts.ua) : url;
            _context2.p = 1;
            _context2.n = 2;
            return timeoutFetch(target, {}, opts.timeout || 6e4);
          case 2:
            r = _context2.v;
            _context2.n = 5;
            break;
          case 3:
            _context2.p = 3;
            _t2 = _context2.v;
            if (net.service) {
              _context2.n = 4;
              break;
            }
            throw new Error(t("Could not reach the server (CORS or network error). The service is not running."));
          case 4:
            throw _t2;
          case 5:
            if (r.ok) {
              _context2.n = 10;
              break;
            }
            msg = "HTTP " + r.status;
            _context2.p = 6;
            _context2.n = 7;
            return r.json();
          case 7:
            j = _context2.v;
            if (j && j.error) msg = j.error;
            _context2.n = 9;
            break;
          case 8:
            _context2.p = 8;
            _t3 = _context2.v;
          case 9:
            throw new Error(msg);
          case 10:
            return _context2.a(2, r.text());
        }
      }, _callee2, null, [[6, 8], [1, 3]]);
    }));
    return _fetchText.apply(this, arguments);
  }
  function fetchJson(_x4, _x5) {
    return _fetchJson.apply(this, arguments);
  }
  function _fetchJson() {
    _fetchJson = _asyncToGenerator(_regenerator().m(function _callee3(url, opts) {
      var t2, _t4;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.p = _context3.n) {
          case 0:
            _context3.n = 1;
            return fetchText(url, opts);
          case 1:
            t2 = _context3.v;
            _context3.p = 2;
            return _context3.a(2, JSON.parse(t2));
          case 3:
            _context3.p = 3;
            _t4 = _context3.v;
            throw new Error(t2("The server did not respond with valid JSON"));
          case 4:
            return _context3.a(2);
        }
      }, _callee3, null, [[2, 3]]);
    }));
    return _fetchJson.apply(this, arguments);
  }
  function serviceJson(_x6, _x7) {
    return _serviceJson.apply(this, arguments);
  }
  function _serviceJson() {
    _serviceJson = _asyncToGenerator(_regenerator().m(function _callee4(path, body) {
      var opts, r;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            opts = body ? {
              method: "POST",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify(body)
            } : {};
            _context4.n = 1;
            return timeoutFetch(SERVICE + path, opts, 3e4);
          case 1:
            r = _context4.v;
            return _context4.a(2, r.json());
        }
      }, _callee4);
    }));
    return _serviceJson.apply(this, arguments);
  }
  var KEY = "luma-iptv.settings";
  var DEFAULTS = {
    playlists: [],
    activeId: "",
    lastChannel: {},
    lastGroup: {},
    favorites: {},
    recent: {},
    hiddenGroups: {},
    groupEdits: {},
    epgOffset: 0,
    epgDays: 2,
    engine: "auto",
    xtreamFormat: "m3u8",
    ua: "",
    autoplay: "preview",
    lang: "en",
    showNumbers: true,
    recentEnabled: true,
    inboxSeen: 0
  };
  var settings = load();
  function load() {
    var s = {};
    try {
      s = JSON.parse(localStorage.getItem(KEY) || "{}") || {};
    } catch (e) {
      s = {};
    }
    var out = {};
    Object.keys(DEFAULTS).forEach(function (k) {
      out[k] = s[k] !== void 0 ? s[k] : JSON.parse(JSON.stringify(DEFAULTS[k]));
    });
    return out;
  }
  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(settings));
    } catch (e) {}
  }
  function activePlaylist() {
    for (var i = 0; i < settings.playlists.length; i++) {
      if (settings.playlists[i].id === settings.activeId) return settings.playlists[i];
    }
    return settings.playlists[0] || null;
  }
  function listFor(map, pid) {
    if (!map[pid]) map[pid] = [];
    return map[pid];
  }
  var DB_NAME = "luma-iptv";
  var dbPromise = null;
  function db() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise(function (resolve, reject) {
      if (!window.indexedDB) return reject(new Error("IndexedDB saknas"));
      var req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = function () {
        req.result.createObjectStore("cache");
      };
      req.onsuccess = function () {
        resolve(req.result);
      };
      req.onerror = function () {
        reject(req.error);
      };
    });
    return dbPromise;
  }
  function cacheGet(key) {
    return db().then(function (d) {
      return new Promise(function (resolve) {
        var tx = d.transaction("cache", "readonly");
        var r = tx.objectStore("cache").get(key);
        r.onsuccess = function () {
          resolve(r.result || null);
        };
        r.onerror = function () {
          resolve(null);
        };
      });
    }).catch(function () {
      return null;
    });
  }
  function cachePut(key, value) {
    return db().then(function (d) {
      return new Promise(function (resolve) {
        var tx = d.transaction("cache", "readwrite");
        tx.objectStore("cache").put(value, key);
        tx.oncomplete = function () {
          resolve(true);
        };
        tx.onerror = function () {
          resolve(false);
        };
      });
    }).catch(function () {
      return false;
    });
  }
  function cacheDel(key) {
    return db().then(function (d) {
      return new Promise(function (resolve) {
        var tx = d.transaction("cache", "readwrite");
        tx.objectStore("cache").delete(key);
        tx.oncomplete = function () {
          resolve(true);
        };
        tx.onerror = function () {
          resolve(false);
        };
      });
    }).catch(function () {
      return false;
    });
  }
  var IS_TIZEN = /tizen/i.test(navigator.userAgent);
  var STALL_MS = 15e3;
  function kindOf(url) {
    var u = url.split("?")[0].toLowerCase();
    if (/\.m3u8$/.test(u) || /\/m3u8\b/.test(u) || /type=m3u8/.test(url.toLowerCase()) || /output=(hls|m3u8)/i.test(url)) return "hls";
    if (/\.ts$/.test(u) || /output=ts/i.test(url) || /\.mpegts$/.test(u)) return "ts";
    if (/\.(mp4|mkv|webm|mov)$/.test(u)) return "file";
    return "unknown";
  }
  var hlsLoaded = null;
  var mpegtsLoaded = null;
  function needHls() {
    return hlsLoaded || (hlsLoaded = loadScript("vendor/hls.min.js"));
  }
  function needMpegts() {
    return mpegtsLoaded || (mpegtsLoaded = loadScript("vendor/mpegts.js"));
  }
  var Player = class {
    constructor(video) {
      this.video = video;
      this.lib = null;
      this.token = 0;
      this.listeners = [];
      this.state = "idle";
      this.message = "";
      this.current = null;
      this.engines = [];
      this.engineIdx = 0;
      this.stallTimer = null;
      this.retries = 0;
      var self = this;
      video.addEventListener("playing", function () {
        self._playing();
      });
      video.addEventListener("timeupdate", function () {
        if (self.state !== "playing" && video.currentTime > 0 && !video.paused) self._playing();
      });
      video.addEventListener("waiting", function () {
        if (self.state === "playing") self._armStall();
      });
      video.addEventListener("error", function () {
        self._fail(t("The video element reported error {code}", {
          code: video.error ? video.error.code : ""
        }));
      });
    }
    on(fn) {
      this.listeners.push(fn);
    }
    _emit() {
      for (var i = 0; i < this.listeners.length; i++) this.listeners[i](this.state, this.message);
    }
    _engineList(url) {
      var pref = settings.engine;
      var k = kindOf(url);
      if (pref === "native") return ["native"];
      if (pref === "hlsjs") return ["hlsjs"];
      if (pref === "mpegts") return ["mpegts"];
      var canHls = !!this.video.canPlayType("application/vnd.apple.mpegurl");
      if (k === "hls") return IS_TIZEN || canHls ? ["native", "hlsjs"] : ["hlsjs", "native"];
      if (k === "ts") return IS_TIZEN ? ["native", "mpegts"] : ["mpegts", "native"];
      if (k === "file") return ["native"];
      return IS_TIZEN ? ["native", "mpegts", "hlsjs"] : ["hlsjs", "mpegts", "native"];
    }
    play(item) {
      this.stop(true);
      this.current = item;
      this.engines = this._engineList(item.url);
      this.engineIdx = 0;
      this.retries = 0;
      this._start();
    }
    retry() {
      if (!this.current) return;
      var item = this.current;
      this.play(item);
    }
    _start() {
      var token = ++this.token;
      var engine = this.engines[this.engineIdx];
      this.state = "loading";
      this.message = this.engineIdx > 0 ? t("Retrying\u2026") : t("Connecting\u2026");
      this._emit();
      this._armStall();
      var self = this;
      var url = this.current.url;
      var ua = this.current.ua;
      var video = this.video;
      if (engine === "native") {
        video.src = url;
        try {
          video.load();
        } catch (e) {}
        var p = video.play();
        if (p && p.catch) p.catch(function () {});
        return;
      }
      if (engine === "hlsjs") {
        needHls().then(function () {
          if (token !== self.token) return;
          var Hls = window.Hls;
          if (!Hls || !Hls.isSupported()) return self._next(t("{lib} is not supported here", {
            lib: "hls.js"
          }));
          var hls = new Hls({
            enableWorker: false,
            lowLatencyMode: false,
            backBufferLength: 30,
            manifestLoadingMaxRetry: 2,
            levelLoadingMaxRetry: 3,
            fragLoadingMaxRetry: 4,
            xhrSetup: net.service ? function (xhr, u) {
              xhr.open("GET", proxied(u, ua), true);
            } : void 0
          });
          self.lib = {
            destroy: function destroy() {
              hls.destroy();
            }
          };
          hls.on(Hls.Events.ERROR, function (ev, data) {
            if (token !== self.token) return;
            if (data.fatal) {
              if (data.type === Hls.ErrorTypes.MEDIA_ERROR && self.retries < 2) {
                self.retries++;
                hls.recoverMediaError();
              } else {
                self._fail("hls.js: " + data.details);
              }
            }
          });
          hls.loadSource(url);
          hls.attachMedia(video);
          hls.on(Hls.Events.MANIFEST_PARSED, function () {
            var p = video.play();
            if (p && p.catch) p.catch(function () {});
          });
        }, function (e) {
          self._next(e.message);
        });
        return;
      }
      if (engine === "mpegts") {
        needMpegts().then(function () {
          if (token !== self.token) return;
          var m = window.mpegts;
          if (!m || !m.isSupported()) return self._next(t("{lib} is not supported here", {
            lib: "mpegts.js"
          }));
          var pl = m.createPlayer({
            type: "mpegts",
            isLive: true,
            url: proxied(url, ua)
          }, {
            enableWorker: false,
            lazyLoad: false,
            liveBufferLatencyChasing: true,
            liveBufferLatencyMaxLatency: 6,
            liveBufferLatencyMinRemain: 1.5
          });
          self.lib = {
            destroy: function destroy() {
              try {
                pl.pause();
                pl.unload();
                pl.detachMediaElement();
                pl.destroy();
              } catch (e) {}
            }
          };
          pl.on(m.Events.ERROR, function (type, detail) {
            if (token !== self.token) return;
            self._fail("mpegts.js: " + type + " " + detail);
          });
          pl.attachMediaElement(video);
          pl.load();
          var p = pl.play();
          if (p && p.catch) p.catch(function () {});
        }, function (e) {
          self._next(e.message);
        });
      }
    }
    _armStall() {
      clearTimeout(this.stallTimer);
      var self = this;
      var token = this.token;
      this.stallTimer = setTimeout(function () {
        if (token !== self.token) return;
        if (self.state === "loading") self._fail(t("No picture after {s} s", {
          s: STALL_MS / 1e3
        }));else if (self.state === "playing") self._reconnect();
      }, STALL_MS);
    }
    _playing() {
      if (!this.current) return;
      clearTimeout(this.stallTimer);
      if (this.state !== "playing") {
        this.state = "playing";
        this.message = "";
        this.retries = 0;
        this._emit();
      }
    }
    _reconnect() {
      this._teardown();
      this._start();
    }
    _fail(msg) {
      if (!this.current) return;
      if (this.state === "playing" && this.retries < 3) {
        this.retries++;
        this._reconnect();
        return;
      }
      this._next(msg);
    }
    _next(msg) {
      if (!this.current) return;
      this._teardown();
      this.engineIdx++;
      if (this.engineIdx < this.engines.length) {
        this._start();
        return;
      }
      clearTimeout(this.stallTimer);
      this.state = "error";
      this.message = t("The channel could not be played.") + " " + (msg || "");
      this._emit();
    }
    _teardown() {
      this.token++;
      if (this.lib) {
        try {
          this.lib.destroy();
        } catch (e) {}
        this.lib = null;
      }
      var v = this.video;
      try {
        v.pause();
        v.removeAttribute("src");
        v.load();
      } catch (e) {}
    }
    stop(silent) {
      clearTimeout(this.stallTimer);
      this._teardown();
      this.current = null;
      this.state = "idle";
      this.message = "";
      if (!silent) this._emit();
    }
    togglePause() {
      var v = this.video;
      if (!this.current) return;
      if (v.paused) {
        var p = v.play();
        if (p && p.catch) p.catch(function () {});
      } else v.pause();
    }
  };
  var ATTR_RE = /([a-zA-Z0-9_-]+)="([^"]*)"/g;
  function parseAttrs(str) {
    var attrs = {};
    var m;
    ATTR_RE.lastIndex = 0;
    while (m = ATTR_RE.exec(str)) attrs[m[1].toLowerCase()] = m[2];
    return attrs;
  }
  function extinfName(line) {
    var inQuote = false;
    var lastComma = -1;
    for (var i = 0; i < line.length; i++) {
      var c = line.charAt(i);
      if (c === '"') inQuote = !inQuote;else if (c === "," && !inQuote) lastComma = i;
    }
    return lastComma >= 0 ? line.slice(lastComma + 1).trim() : "";
  }
  function parseM3U(text) {
    var lines = text.replace(/\r/g, "").split("\n");
    var channels = [];
    var epgUrl = "";
    var cur = null;
    var curGroup = "";
    var userAgent = "";
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (!line) continue;
      if (line.indexOf("#EXTM3U") === 0) {
        var a = parseAttrs(line);
        epgUrl = a["url-tvg"] || a["x-tvg-url"] || a["tvg-url"] || epgUrl;
        continue;
      }
      if (line.indexOf("#EXTINF") === 0) {
        var _a = parseAttrs(line);
        cur = {
          name: extinfName(line) || _a["tvg-name"] || "Channel",
          tvgId: _a["tvg-id"] || "",
          tvgName: _a["tvg-name"] || "",
          logo: _a["tvg-logo"] || _a["logo"] || "",
          group: _a["group-title"] || "",
          chno: parseInt(_a["tvg-chno"] || _a["channel-number"] || "", 10) || 0,
          catchup: _a["catchup"] || _a["catchup-type"] || "",
          catchupDays: parseInt(_a["catchup-days"] || _a["tvg-rec"] || "0", 10) || 0,
          catchupSource: _a["catchup-source"] || "",
          ua: ""
        };
        curGroup = "";
        continue;
      }
      if (line.indexOf("#EXTGRP:") === 0) {
        curGroup = line.slice(8).trim();
        continue;
      }
      if (line.indexOf("#EXTVLCOPT:") === 0) {
        var opt = line.slice(11);
        if (opt.toLowerCase().indexOf("http-user-agent=") === 0) userAgent = opt.slice(16).trim();
        continue;
      }
      if (line.charAt(0) === "#") continue;
      if (!cur) cur = {
        name: line.split("/").pop() || "Channel",
        tvgId: "",
        tvgName: "",
        logo: "",
        group: "",
        chno: 0,
        catchup: "",
        catchupDays: 0,
        catchupSource: "",
        ua: ""
      };
      if (!cur.group && curGroup) cur.group = curGroup;
      if (!cur.group) cur.group = "\xD6vrigt";
      cur.url = line;
      if (userAgent) cur.ua = userAgent;
      channels.push(cur);
      cur = null;
      curGroup = "";
      userAgent = "";
    }
    return {
      channels,
      epgUrl
    };
  }
  var MAX_AGE = 24 * 36e5;
  function trimSlash(s) {
    return String(s || "").replace(/\/+$/, "");
  }
  function xtreamBase(def) {
    var s = trimSlash(def.server.trim());
    if (!/^https?:\/\//i.test(s)) s = "http://" + s;
    return s;
  }
  function xtreamApi(def) {
    return xtreamBase(def) + "/player_api.php?username=" + encodeURIComponent(def.user) + "&password=" + encodeURIComponent(def.pass);
  }
  function xtreamEpgUrl(def) {
    return xtreamBase(def) + "/xmltv.php?username=" + encodeURIComponent(def.user) + "&password=" + encodeURIComponent(def.pass);
  }
  function loadXtream(_x8) {
    return _loadXtream.apply(this, arguments);
  }
  function _loadXtream() {
    _loadXtream = _asyncToGenerator(_regenerator().m(function _callee5(def) {
      var api, auth, cats, streams, catName, catOrder, channels, exp;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            api = xtreamApi(def);
            _context5.n = 1;
            return fetchJson(api);
          case 1:
            auth = _context5.v;
            if (!(!auth || !auth.user_info)) {
              _context5.n = 2;
              break;
            }
            throw new Error(t("Unexpected response from the Xtream server"));
          case 2:
            if (!(String(auth.user_info.auth) === "0")) {
              _context5.n = 3;
              break;
            }
            throw new Error(t("Wrong username or password"));
          case 3:
            if (!(auth.user_info.status && auth.user_info.status !== "Active")) {
              _context5.n = 4;
              break;
            }
            throw new Error(t("The account is not active ({status})", {
              status: auth.user_info.status
            }));
          case 4:
            _context5.n = 5;
            return fetchJson(api + "&action=get_live_categories");
          case 5:
            cats = _context5.v;
            _context5.n = 6;
            return fetchJson(api + "&action=get_live_streams");
          case 6:
            streams = _context5.v;
            catName = {};
            catOrder = {};
            (cats || []).forEach(function (c, i) {
              catName[c.category_id] = c.category_name;
              catOrder[c.category_id] = i;
            });
            channels = (streams || []).map(function (s) {
              return {
                xid: s.stream_id,
                name: String(s.name || "").trim() || t("Channel {n}", {
                  n: s.stream_id
                }),
                tvgId: s.epg_channel_id || "",
                tvgName: "",
                logo: s.stream_icon || "",
                group: catName[s.category_id] || "\xD6vrigt",
                chno: parseInt(s.num, 10) || 0,
                catchup: s.tv_archive ? "xc" : "",
                catchupDays: parseInt(s.tv_archive_duration, 10) || 0,
                ua: "",
                _cat: catOrder[s.category_id] !== void 0 ? catOrder[s.category_id] : 9999
              };
            });
            channels.forEach(function (c, i) {
              c._i = i;
            });
            channels.sort(function (a, b) {
              return a._cat - b._cat || a._i - b._i;
            });
            exp = 0;
            if (auth.user_info.exp_date) exp = parseInt(auth.user_info.exp_date, 10) * 1e3;
            return _context5.a(2, {
              channels,
              epgUrl: xtreamEpgUrl(def),
              expires: exp
            });
        }
      }, _callee5);
    }));
    return _loadXtream.apply(this, arguments);
  }
  function loadM3U(_x9) {
    return _loadM3U.apply(this, arguments);
  }
  function _loadM3U() {
    _loadM3U = _asyncToGenerator(_regenerator().m(function _callee6(def) {
      var text;
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.n) {
          case 0:
            _context6.n = 1;
            return fetchText(def.url, {
              timeout: 12e4
            });
          case 1:
            text = _context6.v;
            if (!(text.indexOf("#EXTINF") < 0 && text.indexOf("#EXTM3U") < 0)) {
              _context6.n = 2;
              break;
            }
            throw new Error(t("The file does not look like an M3U playlist"));
          case 2:
            return _context6.a(2, parseM3U(text));
        }
      }, _callee6);
    }));
    return _loadM3U.apply(this, arguments);
  }
  function fetchPlaylist(_x0, _x1) {
    return _fetchPlaylist.apply(this, arguments);
  }
  function _fetchPlaylist() {
    _fetchPlaylist = _asyncToGenerator(_regenerator().m(function _callee7(def, force) {
      var key, cached, data, out, _t5;
      return _regenerator().w(function (_context7) {
        while (1) switch (_context7.n) {
          case 0:
            key = "pl:" + def.id;
            if (force) {
              _context7.n = 2;
              break;
            }
            _context7.n = 1;
            return cacheGet(key);
          case 1:
            cached = _context7.v;
            if (!(cached && cached.channels && cached.channels.length)) {
              _context7.n = 2;
              break;
            }
            cached.fromCache = true;
            cached.stale = Date.now() - cached.fetchedAt > MAX_AGE;
            return _context7.a(2, cached);
          case 2:
            if (!(def.type === "xtream")) {
              _context7.n = 4;
              break;
            }
            _context7.n = 3;
            return loadXtream(def);
          case 3:
            _t5 = _context7.v;
            _context7.n = 6;
            break;
          case 4:
            _context7.n = 5;
            return loadM3U(def);
          case 5:
            _t5 = _context7.v;
          case 6:
            data = _t5;
            if (data.channels.length) {
              _context7.n = 7;
              break;
            }
            throw new Error(t("The playlist contains no channels"));
          case 7:
            out = {
              channels: data.channels,
              epgUrl: data.epgUrl || "",
              expires: data.expires || 0,
              fetchedAt: Date.now()
            };
            _context7.n = 8;
            return cachePut(key, out);
          case 8:
            return _context7.a(2, out);
        }
      }, _callee7);
    }));
    return _fetchPlaylist.apply(this, arguments);
  }
  function streamUrl(def, ch) {
    if (def.type === "xtream") {
      var fmt = settings.xtreamFormat === "ts" ? "ts" : "m3u8";
      return xtreamBase(def) + "/live/" + encodeURIComponent(def.user) + "/" + encodeURIComponent(def.pass) + "/" + ch.xid + "." + fmt;
    }
    return ch.url;
  }
  function buildModel(def, raw) {
    var seen = {};
    var channels = raw.channels.map(function (c, i) {
      var base = def.type === "xtream" ? "x" + c.xid : hashStr((c.tvgId || "") + "|" + c.name + "|" + c.group);
      if (seen[base]) base = base + "-" + seen[base]++;else seen[base] = 1;
      return {
        uid: base,
        idx: i,
        num: c.chno || i + 1,
        name: c.name,
        logo: c.logo,
        group: c.group,
        tvgId: c.tvgId,
        tvgName: c.tvgName,
        url: c.url,
        xid: c.xid,
        ua: c.ua || "",
        catchup: c.catchup,
        catchupDays: c.catchupDays
      };
    });
    var groupMap = {};
    var groups = [];
    channels.forEach(function (c) {
      var g = groupMap[c.group];
      if (!g) {
        g = groupMap[c.group] = {
          key: "g:" + c.group,
          name: c.group,
          channels: []
        };
        groups.push(g);
      }
      g.channels.push(c);
    });
    var byUid = {};
    channels.forEach(function (c) {
      byUid[c.uid] = c;
    });
    var epgUrls = [];
    if (def.epg) def.epg.split(/[\s,]+/).forEach(function (u) {
      if (u) epgUrls.push(u);
    });
    if (!epgUrls.length && raw.epgUrl) raw.epgUrl.split(",").forEach(function (u) {
      if (u.trim()) epgUrls.push(u.trim());
    });
    return {
      channels,
      groups,
      byUid,
      epgUrls,
      expires: raw.expires || 0,
      fetchedAt: raw.fetchedAt
    };
  }
  var ENT = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    apos: "'"
  };
  function decodeXml(s) {
    if (s.indexOf("&") < 0) return s;
    return s.replace(/&(#x?[0-9a-fA-F]+|[a-z]+);/g, function (m, e) {
      if (e.charAt(0) === "#") {
        var code = e.charAt(1) === "x" || e.charAt(1) === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
        return isNaN(code) ? m : String.fromCharCode(code);
      }
      return ENT[e] !== void 0 ? ENT[e] : m;
    });
  }
  function parseXmltvTime(s) {
    if (!s) return 0;
    var m = /^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})?\s*([+-]\d{2}):?(\d{2})?/.exec(s.trim());
    if (!m) {
      var m2 = /^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})?/.exec(s.trim());
      if (!m2) return 0;
      return Date.UTC(+m2[1], +m2[2] - 1, +m2[3], +m2[4], +m2[5], +(m2[6] || 0));
    }
    var utc = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +(m[6] || 0));
    var sign = m[7].charAt(0) === "-" ? -1 : 1;
    var offMin = sign * (Math.abs(parseInt(m[7], 10)) * 60 + parseInt(m[8] || "0", 10));
    return utc - offMin * 6e4;
  }
  function attr(tag, name) {
    var re = new RegExp("\\s" + name + '\\s*=\\s*"([^"]*)"');
    var m = re.exec(tag);
    if (m) return decodeXml(m[1]);
    var re2 = new RegExp("\\s" + name + "\\s*=\\s*'([^']*)'");
    var m2 = re2.exec(tag);
    return m2 ? decodeXml(m2[1]) : "";
  }
  function childText(xml, name) {
    var open = xml.indexOf("<" + name);
    if (open < 0) return "";
    var gt = xml.indexOf(">", open);
    if (gt < 0) return "";
    if (xml.charAt(gt - 1) === "/") return "";
    var close = xml.indexOf("</" + name + ">", gt);
    if (close < 0) return "";
    var t2 = xml.slice(gt + 1, close);
    if (t2.indexOf("<![CDATA[") >= 0) t2 = t2.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1");
    return decodeXml(t2.trim());
  }
  function allChildText(xml, name) {
    var out = [];
    var pos = 0;
    for (;;) {
      var open = xml.indexOf("<" + name, pos);
      if (open < 0) break;
      var gt = xml.indexOf(">", open);
      var close = xml.indexOf("</" + name + ">", gt);
      if (gt < 0 || close < 0) break;
      out.push(decodeXml(xml.slice(gt + 1, close).trim()));
      pos = close + name.length + 3;
    }
    return out;
  }
  var XmltvParser = class {
    constructor(opts) {
      this.opts = opts || {};
      this.buf = "";
      this.count = 0;
    }
    write(chunk) {
      this.buf += chunk;
      this._drain();
    }
    end() {
      this._drain();
      this.buf = "";
    }
    _drain() {
      var buf = this.buf;
      var pos = 0;
      var opts = this.opts;
      for (;;) {
        var p = buf.indexOf("<programme", pos);
        var c = buf.indexOf("<channel", pos);
        var start = void 0;
        var isProg = void 0;
        if (p < 0 && c < 0) {
          var lt = buf.lastIndexOf("<");
          pos = lt >= pos ? lt : buf.length;
          break;
        }
        if (p >= 0 && (c < 0 || p < c)) {
          start = p;
          isProg = true;
        } else {
          start = c;
          isProg = false;
        }
        var endTag = isProg ? "</programme>" : "</channel>";
        var end = buf.indexOf(endTag, start);
        if (end < 0) {
          if (!isProg) {
            var gt2 = buf.indexOf(">", start);
            if (gt2 > 0 && buf.charAt(gt2 - 1) === "/") {
              var tag2 = buf.slice(start, gt2 + 1);
              if (opts.onChannel) opts.onChannel({
                id: attr(tag2, "id"),
                names: [],
                icon: ""
              });
              pos = gt2 + 1;
              continue;
            }
          }
          pos = start;
          break;
        }
        var xml = buf.slice(start, end + endTag.length);
        pos = end + endTag.length;
        var gt = xml.indexOf(">");
        var tag = xml.slice(0, gt + 1);
        if (isProg) {
          var ch = attr(tag, "channel");
          if (opts.wantProgramme && !opts.wantProgramme(ch)) continue;
          var startMs = parseXmltvTime(attr(tag, "start"));
          var stopMs = parseXmltvTime(attr(tag, "stop")) || startMs + 30 * 6e4;
          if (opts.from && stopMs < opts.from) continue;
          if (opts.to && startMs > opts.to) continue;
          this.count++;
          if (opts.onProgramme) {
            opts.onProgramme({
              channel: ch,
              start: startMs,
              stop: stopMs,
              title: childText(xml, "title"),
              sub: childText(xml, "sub-title"),
              desc: childText(xml, "desc")
            });
          }
        } else if (opts.onChannel) {
          var iconM = /<icon[^>]*src\s*=\s*"([^"]*)"/.exec(xml);
          opts.onChannel({
            id: attr(tag, "id"),
            names: allChildText(xml, "display-name"),
            icon: iconM ? decodeXml(iconM[1]) : ""
          });
        }
      }
      this.buf = buf.slice(pos);
    }
  };
  function normName(s) {
    return String(s || "").toLowerCase().replace(/\[[^\]]*\]|\([^)]*\)/g, " ").replace(/\b(hd|fhd|uhd|4k|sd|hevc|h265|backup)\b/g, " ").replace(/[^a-z0-9åäöæøüéè]+/g, "");
  }
  var EpgStore = class {
    constructor() {
      this.reset();
    }
    reset() {
      this.programmes = {};
      this.aliases = {};
      this.channelCount = 0;
      this.programmeCount = 0;
    }
    createParser(keys, from, to) {
      var wantIds = {};
      var wantNames = {};
      var filter = keys && keys.length > 0;
      if (filter) {
        keys.forEach(function (k) {
          if (k.id) wantIds[k.id.toLowerCase()] = true;
          if (k.name) wantNames[normName(k.name)] = true;
        });
      }
      var self = this;
      return new XmltvParser({
        from,
        to,
        onChannel: function onChannel(ch) {
          if (!ch.id) return;
          var id = ch.id.toLowerCase();
          self.channelCount++;
          for (var i = 0; i < ch.names.length; i++) {
            var n = normName(ch.names[i]);
            if (!n) continue;
            if (!self.aliases[n]) self.aliases[n] = id;
            if (filter && wantNames[n]) wantIds[id] = true;
          }
          var nid = normName(ch.id);
          if (nid && !self.aliases[nid]) self.aliases[nid] = id;
          if (filter && nid && wantNames[nid]) wantIds[id] = true;
        },
        wantProgramme: filter ? function (chId) {
          return !!wantIds[String(chId).toLowerCase()];
        } : null,
        onProgramme: function onProgramme(p) {
          var id = String(p.channel).toLowerCase();
          var list = self.programmes[id];
          if (!list) list = self.programmes[id] = [];
          list.push([p.start, p.stop, p.title, (p.desc || "").slice(0, 600), p.sub || ""]);
          self.programmeCount++;
        }
      });
    }
    finish() {
      var progs = this.programmes;
      Object.keys(progs).forEach(function (id) {
        progs[id].sort(function (a, b) {
          return a[0] - b[0];
        });
        var out = [];
        for (var i = 0; i < progs[id].length; i++) {
          var p = progs[id][i];
          if (out.length && out[out.length - 1][0] === p[0]) continue;
          out.push(p);
        }
        progs[id] = out;
      });
    }
    resolve(key) {
      if (key.id) {
        var id = key.id.toLowerCase();
        if (this.programmes[id]) return id;
        var viaAlias = this.aliases[normName(key.id)];
        if (viaAlias && this.programmes[viaAlias]) return viaAlias;
      }
      if (key.name) {
        var a = this.aliases[normName(key.name)];
        if (a && this.programmes[a]) return a;
      }
      return null;
    }
    query(keys, from, to) {
      var out = {};
      for (var i = 0; i < keys.length; i++) {
        var key = keys[i];
        var id = this.resolve(key);
        if (!id) {
          out[key.k] = [];
          continue;
        }
        var list = this.programmes[id];
        var res = [];
        for (var j = 0; j < list.length; j++) {
          var p = list[j];
          if (p[1] < from) continue;
          if (p[0] > to) break;
          res.push(p);
        }
        out[key.k] = res;
      }
      return out;
    }
  };
  var listeners = [];
  var epg = {
    state: "idle",
    error: "",
    info: null,
    cache: {},
    pending: {},
    model: null,
    key: "",
    local: null,
    cacheFrom: 0,
    cacheTo: 0
  };
  function onEpgUpdate(fn) {
    listeners.push(fn);
  }
  function emit() {
    for (var i = 0; i < listeners.length; i++) listeners[i]();
  }
  function offset() {
    return (settings.epgOffset || 0) * 36e5;
  }
  function resetCache() {
    epg.cache = {};
    epg.pending = {};
    epg.cacheFrom = Date.now() - 4 * 36e5;
    epg.cacheTo = Date.now() + (settings.epgDays || 2) * 864e5;
  }
  function keyFor(c) {
    return {
      k: c.uid,
      id: c.tvgId || "",
      name: c.tvgName || c.name
    };
  }
  var pollTimer = null;
  function loadEpg(_x10, _x11) {
    return _loadEpg.apply(this, arguments);
  }
  function _loadEpg() {
    _loadEpg = _asyncToGenerator(_regenerator().m(function _callee8(model, force) {
      var key, st, store, from, to, keys, i, text, parser, _t6, _t7;
      return _regenerator().w(function (_context8) {
        while (1) switch (_context8.p = _context8.n) {
          case 0:
            epg.model = model;
            resetCache();
            clearTimeout(pollTimer);
            if (model.epgUrls.length) {
              _context8.n = 1;
              break;
            }
            epg.state = "none";
            epg.error = t("No EPG source set");
            emit();
            return _context8.a(2);
          case 1:
            key = hashStr(model.epgUrls.join("|") + "#" + model.channels.length + "#" + settings.epgDays);
            epg.key = key;
            epg.state = "loading";
            epg.error = "";
            emit();
            if (!net.service) {
              _context8.n = 6;
              break;
            }
            _context8.p = 2;
            _context8.n = 3;
            return serviceJson("/epg/load", {
              key,
              urls: model.epgUrls,
              keys: model.channels.map(function (c) {
                return {
                  id: c.tvgId || "",
                  name: c.tvgName || c.name
                };
              }),
              pastHours: 6,
              futureHours: (settings.epgDays || 2) * 24 + 2,
              maxAgeHours: 12,
              ua: settings.ua || "",
              force: !!force
            });
          case 3:
            st = _context8.v;
            handleStatus(st);
            _context8.n = 5;
            break;
          case 4:
            _context8.p = 4;
            _t6 = _context8.v;
            epg.state = "error";
            epg.error = String(_t6.message || _t6);
            emit();
          case 5:
            return _context8.a(2);
          case 6:
            _context8.p = 6;
            store = new EpgStore();
            from = Date.now() - 6 * 36e5;
            to = Date.now() + (settings.epgDays || 2) * 864e5;
            keys = model.channels.map(function (c) {
              return {
                id: c.tvgId || "",
                name: c.tvgName || c.name
              };
            });
            i = 0;
          case 7:
            if (!(i < model.epgUrls.length)) {
              _context8.n = 10;
              break;
            }
            _context8.n = 8;
            return fetchText(model.epgUrls[i], {
              timeout: 18e4
            });
          case 8:
            text = _context8.v;
            parser = store.createParser(keys, from, to);
            parser.write(text);
            parser.end();
          case 9:
            i++;
            _context8.n = 7;
            break;
          case 10:
            store.finish();
            epg.local = store;
            epg.state = store.programmeCount ? "ready" : "error";
            epg.error = store.programmeCount ? "" : t("No programmes found");
            epg.info = {
              programmes: store.programmeCount
            };
            _context8.n = 12;
            break;
          case 11:
            _context8.p = 11;
            _t7 = _context8.v;
            epg.state = "error";
            epg.error = String(_t7.message || _t7);
          case 12:
            emit();
          case 13:
            return _context8.a(2);
        }
      }, _callee8, null, [[6, 11], [2, 4]]);
    }));
    return _loadEpg.apply(this, arguments);
  }
  function handleStatus(st) {
    epg.info = st;
    if (st.key && st.key !== epg.key) return;
    var prev = epg.state;
    if (st.state === "ready") {
      epg.state = "ready";
      epg.error = "";
      if (prev !== "ready") resetCache();
      emit();
    } else if (st.state === "error") {
      epg.state = "error";
      epg.error = st.error || t("Unknown error");
      emit();
    } else {
      epg.state = "loading";
      if (prev !== "loading") emit();
      pollTimer = setTimeout(function () {
        serviceJson("/epg/status").then(handleStatus, function () {
          pollTimer = setTimeout(function () {
            serviceJson("/epg/status").then(handleStatus, function () {});
          }, 4e3);
        });
      }, 2e3);
    }
  }
  var batchTimer = null;
  var batch = [];
  function flush() {
    batchTimer = null;
    var list = batch;
    batch = [];
    if (!list.length) return;
    if (epg.local) {
      var res = epg.local.query(list.map(keyFor), epg.cacheFrom, epg.cacheTo);
      list.forEach(function (c) {
        epg.cache[c.uid] = res[c.uid] || [];
        delete epg.pending[c.uid];
      });
      emit();
      return;
    }
    serviceJson("/epg/get", {
      keys: list.map(keyFor),
      from: epg.cacheFrom - offset(),
      to: epg.cacheTo - offset()
    }).then(function (r) {
      var data = r && r.data || {};
      list.forEach(function (c) {
        delete epg.pending[c.uid];
        if (data[c.uid]) epg.cache[c.uid] = data[c.uid];
      });
      emit();
    }, function () {
      list.forEach(function (c) {
        delete epg.pending[c.uid];
      });
    });
  }
  function programmes(c) {
    if (!c) return null;
    if (epg.state !== "ready") return null;
    if (Date.now() > epg.cacheFrom + 6 * 36e5) resetCache();
    var list = epg.cache[c.uid];
    if (list) {
      var off = offset();
      if (!off) return list;
      return list.map(function (p) {
        return [p[0] + off, p[1] + off, p[2], p[3], p[4]];
      });
    }
    if (!epg.pending[c.uid]) {
      epg.pending[c.uid] = true;
      batch.push(c);
      if (!batchTimer) batchTimer = setTimeout(flush, 30);
    }
    return null;
  }
  function nowNext(c, t2) {
    var list = programmes(c);
    if (!list) return {
      now: null,
      next: null,
      loaded: false
    };
    t2 = t2 || Date.now();
    for (var i = 0; i < list.length; i++) {
      if (list[i][0] <= t2 && list[i][1] > t2) return {
        now: list[i],
        next: list[i + 1] || null,
        loaded: true
      };
      if (list[i][0] > t2) return {
        now: null,
        next: list[i],
        loaded: true
      };
    }
    return {
      now: null,
      next: null,
      loaded: true
    };
  }
  var app = {
    def: null,
    model: null,
    player: null,
    playing: null,
    prevPlaying: null,
    groupKey: "all",
    loading: false,
    loadError: "",
    nav: {},
    listeners: []
  };
  function onChange(fn) {
    app.listeners.push(fn);
  }
  function changed(what) {
    invalidate();
    for (var i = 0; i < app.listeners.length; i++) app.listeners[i](what);
  }
  function specialGroups() {
    var pid = app.def ? app.def.id : "";
    var favs = listFor(settings.favorites, pid);
    var rec = listFor(settings.recent, pid);
    var out = [{
      key: "all",
      name: t("All channels"),
      count: app.model ? channelsIn("all").length : 0
    }, {
      key: "fav",
      name: t("Favorites"),
      count: favs.length
    }];
    if (recentOn()) out.push({
      key: "recent",
      name: t("Recently watched"),
      count: rec.length
    });
    return out;
  }
  function recentOn() {
    return settings.recentEnabled !== false;
  }
  function setRecentEnabled(on) {
    settings.recentEnabled = !!on;
    if (!on) {
      Object.keys(settings.recent).forEach(function (pid) {
        settings.recent[pid] = [];
      });
      if (app.groupKey === "recent") app.groupKey = "all";
      Object.keys(settings.lastGroup).forEach(function (pid) {
        if (settings.lastGroup[pid] === "recent") settings.lastGroup[pid] = "all";
      });
    }
    save();
    changed("group");
  }
  function edits() {
    var pid = app.def ? app.def.id : "";
    var e = settings.groupEdits[pid];
    if (!e) e = settings.groupEdits[pid] = {
      order: [],
      rename: {},
      hiddenCh: []
    };
    if (!e.order) e.order = [];
    if (!e.rename) e.rename = {};
    if (!e.hiddenCh) e.hiddenCh = [];
    return e;
  }
  var cache = null;
  function invalidate() {
    cache = null;
  }
  function build() {
    if (cache) return cache;
    var e = edits();
    var hiddenG = listFor(settings.hiddenGroups, app.def.id);
    var hiddenCh = {};
    e.hiddenCh.forEach(function (u) {
      hiddenCh[u] = true;
    });
    var rank = {};
    e.order.forEach(function (n, i) {
      rank[n] = i;
    });
    var groups = app.model.groups.map(function (g, i) {
      return {
        key: g.key,
        orig: g.name,
        name: displayGroup(g.name),
        hidden: hiddenG.indexOf(g.name) >= 0,
        all: g.channels,
        channels: g.channels.filter(function (c) {
          return !hiddenCh[c.uid];
        }),
        _r: rank[g.name] !== void 0 ? rank[g.name] : 1e5 + i
      };
    });
    groups.sort(function (a, b) {
      return a._r - b._r;
    });
    var visible = groups.filter(function (g) {
      return !g.hidden;
    });
    var all = [];
    visible.forEach(function (g) {
      all = all.concat(g.channels);
    });
    var byKey = {};
    groups.forEach(function (g) {
      byKey[g.key] = g;
    });
    cache = {
      groups,
      visible,
      all,
      byKey,
      hiddenCh
    };
    return cache;
  }
  function allGroups() {
    return app.model ? build().groups : [];
  }
  function visibleGroups() {
    return app.model ? build().visible : [];
  }
  function isHiddenChannel(c) {
    return !!c && !!build().hiddenCh[c.uid];
  }
  function displayGroup(orig) {
    return app.def && edits().rename[orig] || (orig === "\xD6vrigt" ? t("Other") : orig);
  }
  function groupName(key) {
    var sp = specialGroups();
    for (var i = 0; i < sp.length; i++) if (sp[i].key === key) return sp[i].name;
    return key.indexOf("g:") === 0 ? displayGroup(key.slice(2)) : key;
  }
  function channelsIn(key) {
    if (!app.model) return [];
    var pid = app.def.id;
    var byUid = app.model.byUid;
    var b = build();
    if (key === "all") return b.all;
    if (key === "fav") return listFor(settings.favorites, pid).map(function (u) {
      return byUid[u];
    }).filter(Boolean);
    if (key === "recent") return !recentOn() ? [] : listFor(settings.recent, pid).map(function (u) {
      return byUid[u];
    }).filter(Boolean);
    var g = b.byKey[key];
    return g ? g.channels : [];
  }
  function renameGroup(orig, name) {
    var e = edits();
    name = String(name || "").trim();
    if (!name || name === orig) delete e.rename[orig];else e.rename[orig] = name;
    save();
    changed("group");
  }
  function moveGroup(orig, dir) {
    var e = edits();
    var names = allGroups().map(function (g) {
      return g.orig;
    });
    var i = names.indexOf(orig);
    var j = i + dir;
    if (i < 0 || j < 0 || j >= names.length) return false;
    names[i] = names[j];
    names[j] = orig;
    e.order = names;
    save();
    changed("group");
    return true;
  }
  function resetGroupOrder() {
    edits().order = [];
    save();
    changed("group");
  }
  function setGroupHidden(orig, hide) {
    var list = listFor(settings.hiddenGroups, app.def.id);
    var i = list.indexOf(orig);
    if (hide && i < 0) list.push(orig);
    if (!hide && i >= 0) list.splice(i, 1);
    save();
    if (hide && app.groupKey === "g:" + orig) app.groupKey = "all";
    changed("group");
  }
  function setChannelHidden(c, hide) {
    var e = edits();
    var i = e.hiddenCh.indexOf(c.uid);
    if (hide && i < 0) e.hiddenCh.push(c.uid);
    if (!hide && i >= 0) e.hiddenCh.splice(i, 1);
    save();
    changed("group");
  }
  function setGroup(key) {
    app.groupKey = key;
    if (app.def) {
      settings.lastGroup[app.def.id] = key;
      save();
    }
    changed("group");
  }
  function isFav(c) {
    return !!c && listFor(settings.favorites, app.def.id).indexOf(c.uid) >= 0;
  }
  function toggleFav(c) {
    if (!c) return;
    var list = listFor(settings.favorites, app.def.id);
    var i = list.indexOf(c.uid);
    if (i >= 0) {
      list.splice(i, 1);
      toast(t("Removed from favorites: {name}", {
        name: c.name
      }));
    } else {
      list.push(c.uid);
      toast(t("Added to favorites: {name}", {
        name: c.name
      }));
    }
    save();
    changed("fav");
  }
  function clearRecent() {
    if (!app.def) return;
    settings.recent[app.def.id] = [];
    save();
    toast(t("Recently watched has been cleared"));
    changed("group");
  }
  function playChannel(c) {
    if (!c || !app.player) return;
    if (app.playing && app.playing.uid === c.uid && app.player.state !== "error" && app.player.state !== "idle") return;
    if (app.playing && app.playing.uid !== c.uid) app.prevPlaying = app.playing;
    app.playing = c;
    app.player.play({
      url: streamUrl(app.def, c),
      ua: c.ua || settings.ua,
      title: c.name
    });
    var pid = app.def.id;
    settings.lastChannel[pid] = c.uid;
    if (recentOn()) {
      var rec = listFor(settings.recent, pid);
      var i = rec.indexOf(c.uid);
      if (i >= 0) rec.splice(i, 1);
      rec.unshift(c.uid);
      if (rec.length > 30) rec.length = 30;
    }
    save();
    changed("playing");
  }
  function stopPlayback() {
    if (app.player) app.player.stop();
    app.playing = null;
    changed("playing");
  }
  function zap(dir) {
    var list = channelsIn(app.groupKey);
    if (!list.length) list = app.model ? app.model.channels : [];
    if (!list.length) return null;
    var i = -1;
    if (app.playing) {
      for (var j = 0; j < list.length; j++) if (list[j].uid === app.playing.uid) {
        i = j;
        break;
      }
    }
    var n = i < 0 ? 0 : (i + dir + list.length) % list.length;
    playChannel(list[n]);
    return list[n];
  }
  function findByNumber(num) {
    if (!app.model) return null;
    var chs = app.model.channels;
    for (var i = 0; i < chs.length; i++) if (chs[i].num === num) return chs[i];
    return null;
  }
  function search(q) {
    if (!app.model || !q) return [];
    var f = fold(q.trim());
    if (!f) return [];
    var starts = [];
    var contains = [];
    var chs = app.model.channels;
    var hidden = build().hiddenCh;
    for (var i = 0; i < chs.length; i++) {
      if (hidden[chs[i].uid]) continue;
      var n = fold(chs[i].name);
      var p = n.indexOf(f);
      if (p === 0) starts.push(chs[i]);else if (p > 0) contains.push(chs[i]);
      if (starts.length > 200) break;
    }
    return starts.concat(contains).slice(0, 200);
  }
  function loadActive(_x12) {
    return _loadActive.apply(this, arguments);
  }
  function _loadActive() {
    _loadActive = _asyncToGenerator(_regenerator().m(function _callee9(force) {
      var def, raw, lg, _t8;
      return _regenerator().w(function (_context9) {
        while (1) switch (_context9.p = _context9.n) {
          case 0:
            def = activePlaylist();
            app.def = def;
            app.model = null;
            invalidate();
            app.loadError = "";
            if (def) {
              _context9.n = 1;
              break;
            }
            changed("model");
            return _context9.a(2, false);
          case 1:
            settings.activeId = def.id;
            app.loading = true;
            changed("loading");
            _context9.p = 2;
            _context9.n = 3;
            return fetchPlaylist(def, force);
          case 3:
            raw = _context9.v;
            _context9.n = 5;
            break;
          case 4:
            _context9.p = 4;
            _t8 = _context9.v;
            app.loading = false;
            app.loadError = String(_t8.message || _t8);
            changed("model");
            return _context9.a(2, false);
          case 5:
            app.model = buildModel(def, raw);
            invalidate();
            app.loading = false;
            lg = settings.lastGroup[def.id];
            app.groupKey = lg && (lg === "all" || lg === "fav" || lg === "recent" && recentOn() || channelsIn(lg).length) ? lg : "all";
            if (!channelsIn(app.groupKey).length) app.groupKey = "all";
            def.updatedAt = raw.fetchedAt;
            save();
            changed("model");
            loadEpg(app.model, false);
            if (raw.stale) {
              fetchPlaylist(def, true).then(function (fresh) {
                if (app.def !== def) return;
                app.model = buildModel(def, fresh);
                invalidate();
                def.updatedAt = fresh.fetchedAt;
                save();
                changed("model");
                loadEpg(app.model, false);
              }, function () {});
            }
            return _context9.a(2, true);
        }
      }, _callee9, null, [[2, 4]]);
    }));
    return _loadActive.apply(this, arguments);
  }
  function lastChannel() {
    if (!app.model || !app.def) return null;
    return app.model.byUid[settings.lastChannel[app.def.id]] || null;
  }
  var stack = [];
  function layers() {
    return document.getElementById("layers");
  }
  function push(screen) {
    var prev = stack[stack.length - 1];
    if (prev && prev.onCover) prev.onCover();
    stack.push(screen);
    if (screen.el && !screen.el.parentNode) layers().appendChild(screen.el);
    if (screen.onShow) screen.onShow();
    return screen;
  }
  function pop(screen) {
    var i = screen ? stack.indexOf(screen) : stack.length - 1;
    if (i < 0) return;
    var s = stack.splice(i, 1)[0];
    if (s.onHide) s.onHide();
    if (s.el && s.el.parentNode) s.el.parentNode.removeChild(s.el);
    var top2 = stack[stack.length - 1];
    if (top2 && top2.onUncover && i === stack.length) top2.onUncover();
  }
  function top() {
    return stack[stack.length - 1];
  }
  function has(screen) {
    return stack.indexOf(screen) >= 0;
  }
  function popTo(screen) {
    while (stack.length && top() !== screen) pop();
  }
  function resetStack() {
    while (stack.length) pop();
  }
  function dispatchKey(name, e) {
    for (var i = stack.length - 1; i >= 0; i--) {
      var s = stack[i];
      if (s.onKey && s.onKey(name, e) !== false) return true;
      if (s.modal !== false) return true;
    }
    return false;
  }
  var VList = class {
    constructor(opts) {
      this.itemHeight = opts.itemHeight;
      this.height = opts.height;
      this.renderItem = opts.render;
      this.items = [];
      this.focus = 0;
      this.topIdx = 0;
      this.focused = true;
      this.el = el("div", "vlist");
      this.el.style.left = (opts.left || 0) + "px";
      this.el.style.top = (opts.top || 0) + "px";
      this.el.style.width = (opts.width || 600) + "px";
      this.el.style.height = this.height + "px";
      this.skip = opts.skip || null;
    }
    get rows() {
      return Math.floor(this.height / this.itemHeight);
    }
    setItems(items, focus) {
      this.items = items || [];
      this.focus = clamp(focus === void 0 ? this.focus : focus, 0, Math.max(0, this.items.length - 1));
      if (this.skip && this.items.length && this.skip(this.items[this.focus])) this.move(1, true);
      this._scroll(true);
      this.render();
    }
    current() {
      return this.items[this.focus];
    }
    move(d, silent) {
      if (!this.items.length) return false;
      var f = this.focus;
      var n = this.items.length;
      for (var tries = 0; tries < n; tries++) {
        f = f + d;
        if (f < 0 || f >= n) {
          if (Math.abs(d) > 1) {
            f = clamp(f, 0, n - 1);
          } else return false;
        }
        if (!this.skip || !this.skip(this.items[f])) break;
        if (Math.abs(d) > 1) d = d > 0 ? 1 : -1;
      }
      if (f === this.focus) return false;
      this.focus = f;
      this._scroll(false);
      if (!silent) this.render();
      return true;
    }
    _scroll(center) {
      var rows = this.rows;
      if (center) {
        this.topIdx = clamp(this.focus - Math.floor(rows / 2), 0, Math.max(0, this.items.length - rows));
        return;
      }
      if (this.focus < this.topIdx + 1) this.topIdx = Math.max(0, this.focus - 1);
      if (this.focus > this.topIdx + rows - 2) this.topIdx = Math.min(Math.max(0, this.items.length - rows), this.focus - rows + 2);
    }
    render() {
      clear(this.el);
      var rows = this.rows + 1;
      for (var i = this.topIdx; i < Math.min(this.items.length, this.topIdx + rows); i++) {
        var node = this.renderItem(this.items[i], i, this.focused && i === this.focus);
        node.classList.add("vitem");
        node.style.top = (i - this.topIdx) * this.itemHeight + "px";
        this.el.appendChild(node);
      }
    }
  };
  function dialog(title, text, buttons) {
    return new Promise(function (resolve) {
      var back = el("div", "dlg-back");
      var box = el("div", "dlg");
      box.appendChild(el("h2", "", title));
      if (text) box.appendChild(el("p", "", text));
      var btns = el("div", "btns");
      var nodes = (buttons || [t("OK")]).map(function (b) {
        var n = el("div", "btn", b);
        btns.appendChild(n);
        return n;
      });
      box.appendChild(btns);
      back.appendChild(box);
      var f = 0;
      function draw() {
        nodes.forEach(function (n, i) {
          n.className = "btn" + (i === f ? " focus" : "");
        });
      }
      draw();
      var scr = {
        el: back,
        onKey: function onKey(k) {
          if (k === "left") {
            f = Math.max(0, f - 1);
            draw();
          } else if (k === "right") {
            f = Math.min(nodes.length - 1, f + 1);
            draw();
          } else if (k === "ok") {
            pop(scr);
            resolve(f);
          } else if (k === "back") {
            pop(scr);
            resolve(-1);
          }
          return true;
        }
      };
      push(scr);
    });
  }
  function menuDialog(title, items) {
    return new Promise(function (resolve) {
      var back = el("div", "dlg-back");
      var box = el("div", "dlg");
      box.appendChild(el("h2", "", title));
      var holder = el("div", "mlist");
      holder.style.position = "relative";
      holder.style.height = Math.min(items.length, 7) * 72 + "px";
      box.appendChild(holder);
      back.appendChild(box);
      var list = new VList({
        itemHeight: 72,
        height: Math.min(items.length, 7) * 72,
        width: 888,
        render: function render(it, i, f) {
          var n = el("div", "mitem" + (f ? " focus" : "") + (it.danger ? " danger" : ""));
          n.appendChild(el("div", "l", it.label));
          return n;
        }
      });
      holder.appendChild(list.el);
      list.setItems(items, 0);
      var scr = {
        el: back,
        onKey: function onKey(k) {
          if (k === "up") list.move(-1);else if (k === "down") list.move(1);else if (k === "ok") {
            var it = list.current();
            if (it && it.action) it.action();
            pop(scr);
            resolve(it);
          } else if (k === "back") {
            pop(scr);
            resolve(null);
          }
          return true;
        }
      };
      push(scr);
    });
  }
  var qrcode = function qrcode(typeNumber, errorCorrectionLevel) {
    var PAD0 = 236;
    var PAD1 = 17;
    var _typeNumber = typeNumber;
    var _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
    var _modules = null;
    var _moduleCount = 0;
    var _dataCache = null;
    var _dataList = [];
    var _this = {};
    var makeImpl = function makeImpl(test, maskPattern) {
      _moduleCount = _typeNumber * 4 + 17;
      _modules = function (moduleCount) {
        var modules = new Array(moduleCount);
        for (var row = 0; row < moduleCount; row += 1) {
          modules[row] = new Array(moduleCount);
          for (var col = 0; col < moduleCount; col += 1) {
            modules[row][col] = null;
          }
        }
        return modules;
      }(_moduleCount);
      setupPositionProbePattern(0, 0);
      setupPositionProbePattern(_moduleCount - 7, 0);
      setupPositionProbePattern(0, _moduleCount - 7);
      setupPositionAdjustPattern();
      setupTimingPattern();
      setupTypeInfo(test, maskPattern);
      if (_typeNumber >= 7) {
        setupTypeNumber(test);
      }
      if (_dataCache == null) {
        _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
      }
      mapData(_dataCache, maskPattern);
    };
    var setupPositionProbePattern = function setupPositionProbePattern(row, col) {
      for (var r = -1; r <= 7; r += 1) {
        if (row + r <= -1 || _moduleCount <= row + r) continue;
        for (var c = -1; c <= 7; c += 1) {
          if (col + c <= -1 || _moduleCount <= col + c) continue;
          if (0 <= r && r <= 6 && (c == 0 || c == 6) || 0 <= c && c <= 6 && (r == 0 || r == 6) || 2 <= r && r <= 4 && 2 <= c && c <= 4) {
            _modules[row + r][col + c] = true;
          } else {
            _modules[row + r][col + c] = false;
          }
        }
      }
    };
    var getBestMaskPattern = function getBestMaskPattern() {
      var minLostPoint = 0;
      var pattern = 0;
      for (var i = 0; i < 8; i += 1) {
        makeImpl(true, i);
        var lostPoint = QRUtil.getLostPoint(_this);
        if (i == 0 || minLostPoint > lostPoint) {
          minLostPoint = lostPoint;
          pattern = i;
        }
      }
      return pattern;
    };
    var setupTimingPattern = function setupTimingPattern() {
      for (var r = 8; r < _moduleCount - 8; r += 1) {
        if (_modules[r][6] != null) {
          continue;
        }
        _modules[r][6] = r % 2 == 0;
      }
      for (var c = 8; c < _moduleCount - 8; c += 1) {
        if (_modules[6][c] != null) {
          continue;
        }
        _modules[6][c] = c % 2 == 0;
      }
    };
    var setupPositionAdjustPattern = function setupPositionAdjustPattern() {
      var pos = QRUtil.getPatternPosition(_typeNumber);
      for (var i = 0; i < pos.length; i += 1) {
        for (var j = 0; j < pos.length; j += 1) {
          var row = pos[i];
          var col = pos[j];
          if (_modules[row][col] != null) {
            continue;
          }
          for (var r = -2; r <= 2; r += 1) {
            for (var c = -2; c <= 2; c += 1) {
              if (r == -2 || r == 2 || c == -2 || c == 2 || r == 0 && c == 0) {
                _modules[row + r][col + c] = true;
              } else {
                _modules[row + r][col + c] = false;
              }
            }
          }
        }
      }
    };
    var setupTypeNumber = function setupTypeNumber(test) {
      var bits = QRUtil.getBCHTypeNumber(_typeNumber);
      for (var i = 0; i < 18; i += 1) {
        var mod = !test && (bits >> i & 1) == 1;
        _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;
      }
      for (var _i = 0; _i < 18; _i += 1) {
        var _mod = !test && (bits >> _i & 1) == 1;
        _modules[_i % 3 + _moduleCount - 8 - 3][Math.floor(_i / 3)] = _mod;
      }
    };
    var setupTypeInfo = function setupTypeInfo(test, maskPattern) {
      var data = _errorCorrectionLevel << 3 | maskPattern;
      var bits = QRUtil.getBCHTypeInfo(data);
      for (var i = 0; i < 15; i += 1) {
        var mod = !test && (bits >> i & 1) == 1;
        if (i < 6) {
          _modules[i][8] = mod;
        } else if (i < 8) {
          _modules[i + 1][8] = mod;
        } else {
          _modules[_moduleCount - 15 + i][8] = mod;
        }
      }
      for (var _i2 = 0; _i2 < 15; _i2 += 1) {
        var _mod2 = !test && (bits >> _i2 & 1) == 1;
        if (_i2 < 8) {
          _modules[8][_moduleCount - _i2 - 1] = _mod2;
        } else if (_i2 < 9) {
          _modules[8][15 - _i2 - 1 + 1] = _mod2;
        } else {
          _modules[8][15 - _i2 - 1] = _mod2;
        }
      }
      _modules[_moduleCount - 8][8] = !test;
    };
    var mapData = function mapData(data, maskPattern) {
      var inc = -1;
      var row = _moduleCount - 1;
      var bitIndex = 7;
      var byteIndex = 0;
      var maskFunc = QRUtil.getMaskFunction(maskPattern);
      for (var col = _moduleCount - 1; col > 0; col -= 2) {
        if (col == 6) col -= 1;
        while (true) {
          for (var c = 0; c < 2; c += 1) {
            if (_modules[row][col - c] == null) {
              var dark = false;
              if (byteIndex < data.length) {
                dark = (data[byteIndex] >>> bitIndex & 1) == 1;
              }
              var mask = maskFunc(row, col - c);
              if (mask) {
                dark = !dark;
              }
              _modules[row][col - c] = dark;
              bitIndex -= 1;
              if (bitIndex == -1) {
                byteIndex += 1;
                bitIndex = 7;
              }
            }
          }
          row += inc;
          if (row < 0 || _moduleCount <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    };
    var createBytes = function createBytes(buffer, rsBlocks) {
      var offset2 = 0;
      var maxDcCount = 0;
      var maxEcCount = 0;
      var dcdata = new Array(rsBlocks.length);
      var ecdata = new Array(rsBlocks.length);
      for (var r = 0; r < rsBlocks.length; r += 1) {
        var dcCount = rsBlocks[r].dataCount;
        var ecCount = rsBlocks[r].totalCount - dcCount;
        maxDcCount = Math.max(maxDcCount, dcCount);
        maxEcCount = Math.max(maxEcCount, ecCount);
        dcdata[r] = new Array(dcCount);
        for (var i = 0; i < dcdata[r].length; i += 1) {
          dcdata[r][i] = 255 & buffer.getBuffer()[i + offset2];
        }
        offset2 += dcCount;
        var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
        var rawPoly = _qrPolynomial(dcdata[r], rsPoly.getLength() - 1);
        var modPoly = rawPoly.mod(rsPoly);
        ecdata[r] = new Array(rsPoly.getLength() - 1);
        for (var _i3 = 0; _i3 < ecdata[r].length; _i3 += 1) {
          var modIndex = _i3 + modPoly.getLength() - ecdata[r].length;
          ecdata[r][_i3] = modIndex >= 0 ? modPoly.getAt(modIndex) : 0;
        }
      }
      var totalCodeCount = 0;
      for (var _i4 = 0; _i4 < rsBlocks.length; _i4 += 1) {
        totalCodeCount += rsBlocks[_i4].totalCount;
      }
      var data = new Array(totalCodeCount);
      var index = 0;
      for (var _i5 = 0; _i5 < maxDcCount; _i5 += 1) {
        for (var _r = 0; _r < rsBlocks.length; _r += 1) {
          if (_i5 < dcdata[_r].length) {
            data[index] = dcdata[_r][_i5];
            index += 1;
          }
        }
      }
      for (var _i6 = 0; _i6 < maxEcCount; _i6 += 1) {
        for (var _r2 = 0; _r2 < rsBlocks.length; _r2 += 1) {
          if (_i6 < ecdata[_r2].length) {
            data[index] = ecdata[_r2][_i6];
            index += 1;
          }
        }
      }
      return data;
    };
    var createData = function createData(typeNumber2, errorCorrectionLevel2, dataList) {
      var rsBlocks = QRRSBlock.getRSBlocks(typeNumber2, errorCorrectionLevel2);
      var buffer = qrBitBuffer();
      for (var i = 0; i < dataList.length; i += 1) {
        var data = dataList[i];
        buffer.put(data.getMode(), 4);
        buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber2));
        data.write(buffer);
      }
      var totalDataCount = 0;
      for (var _i7 = 0; _i7 < rsBlocks.length; _i7 += 1) {
        totalDataCount += rsBlocks[_i7].dataCount;
      }
      if (buffer.getLengthInBits() > totalDataCount * 8) {
        throw "code length overflow. (" + buffer.getLengthInBits() + ">" + totalDataCount * 8 + ")";
      }
      if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
        buffer.put(0, 4);
      }
      while (buffer.getLengthInBits() % 8 != 0) {
        buffer.putBit(false);
      }
      while (true) {
        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD0, 8);
        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD1, 8);
      }
      return createBytes(buffer, rsBlocks);
    };
    _this.addData = function (data, mode) {
      mode = mode || "Byte";
      var newData = null;
      switch (mode) {
        case "Numeric":
          newData = qrNumber(data);
          break;
        case "Alphanumeric":
          newData = qrAlphaNum(data);
          break;
        case "Byte":
          newData = qr8BitByte(data);
          break;
        case "Kanji":
          newData = qrKanji(data);
          break;
        default:
          throw "mode:" + mode;
      }
      _dataList.push(newData);
      _dataCache = null;
    };
    _this.isDark = function (row, col) {
      if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
        throw row + "," + col;
      }
      return _modules[row][col];
    };
    _this.getModuleCount = function () {
      return _moduleCount;
    };
    _this.make = function () {
      if (_typeNumber < 1) {
        var typeNumber2 = 1;
        for (; typeNumber2 < 40; typeNumber2++) {
          var rsBlocks = QRRSBlock.getRSBlocks(typeNumber2, _errorCorrectionLevel);
          var buffer = qrBitBuffer();
          for (var i = 0; i < _dataList.length; i++) {
            var data = _dataList[i];
            buffer.put(data.getMode(), 4);
            buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber2));
            data.write(buffer);
          }
          var totalDataCount = 0;
          for (var _i8 = 0; _i8 < rsBlocks.length; _i8++) {
            totalDataCount += rsBlocks[_i8].dataCount;
          }
          if (buffer.getLengthInBits() <= totalDataCount * 8) {
            break;
          }
        }
        _typeNumber = typeNumber2;
      }
      makeImpl(false, getBestMaskPattern());
    };
    _this.createTableTag = function (cellSize, margin) {
      cellSize = cellSize || 2;
      margin = typeof margin == "undefined" ? cellSize * 4 : margin;
      var qrHtml = "";
      qrHtml += '<table style="';
      qrHtml += " border-width: 0px; border-style: none;";
      qrHtml += " border-collapse: collapse;";
      qrHtml += " padding: 0px; margin: " + margin + "px;";
      qrHtml += '">';
      qrHtml += "<tbody>";
      for (var r = 0; r < _this.getModuleCount(); r += 1) {
        qrHtml += "<tr>";
        for (var c = 0; c < _this.getModuleCount(); c += 1) {
          qrHtml += '<td style="';
          qrHtml += " border-width: 0px; border-style: none;";
          qrHtml += " border-collapse: collapse;";
          qrHtml += " padding: 0px; margin: 0px;";
          qrHtml += " width: " + cellSize + "px;";
          qrHtml += " height: " + cellSize + "px;";
          qrHtml += " background-color: ";
          qrHtml += _this.isDark(r, c) ? "#000000" : "#ffffff";
          qrHtml += ";";
          qrHtml += '"/>';
        }
        qrHtml += "</tr>";
      }
      qrHtml += "</tbody>";
      qrHtml += "</table>";
      return qrHtml;
    };
    _this.createSvgTag = function (cellSize, margin, alt, title) {
      var opts = {};
      if (_typeof(arguments[0]) == "object") {
        opts = arguments[0];
        cellSize = opts.cellSize;
        margin = opts.margin;
        alt = opts.alt;
        title = opts.title;
      }
      cellSize = cellSize || 2;
      margin = typeof margin == "undefined" ? cellSize * 4 : margin;
      alt = typeof alt === "string" ? {
        text: alt
      } : alt || {};
      alt.text = alt.text || null;
      alt.id = alt.text ? alt.id || "qrcode-description" : null;
      title = typeof title === "string" ? {
        text: title
      } : title || {};
      title.text = title.text || null;
      title.id = title.text ? title.id || "qrcode-title" : null;
      var size = _this.getModuleCount() * cellSize + margin * 2;
      var c,
        mc,
        r,
        mr,
        qrSvg2 = "",
        rect;
      rect = "l" + cellSize + ",0 0," + cellSize + " -" + cellSize + ",0 0,-" + cellSize + "z ";
      qrSvg2 += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
      qrSvg2 += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : "";
      qrSvg2 += ' viewBox="0 0 ' + size + " " + size + '" ';
      qrSvg2 += ' preserveAspectRatio="xMinYMin meet"';
      qrSvg2 += title.text || alt.text ? ' role="img" aria-labelledby="' + escapeXml([title.id, alt.id].join(" ").trim()) + '"' : "";
      qrSvg2 += ">";
      qrSvg2 += title.text ? '<title id="' + escapeXml(title.id) + '">' + escapeXml(title.text) + "</title>" : "";
      qrSvg2 += alt.text ? '<description id="' + escapeXml(alt.id) + '">' + escapeXml(alt.text) + "</description>" : "";
      qrSvg2 += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
      qrSvg2 += '<path d="';
      for (r = 0; r < _this.getModuleCount(); r += 1) {
        mr = r * cellSize + margin;
        for (c = 0; c < _this.getModuleCount(); c += 1) {
          if (_this.isDark(r, c)) {
            mc = c * cellSize + margin;
            qrSvg2 += "M" + mc + "," + mr + rect;
          }
        }
      }
      qrSvg2 += '" stroke="transparent" fill="black"/>';
      qrSvg2 += "</svg>";
      return qrSvg2;
    };
    _this.createDataURL = function (cellSize, margin) {
      cellSize = cellSize || 2;
      margin = typeof margin == "undefined" ? cellSize * 4 : margin;
      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;
      return createDataURL(size, size, function (x, y) {
        if (min <= x && x < max && min <= y && y < max) {
          var c = Math.floor((x - min) / cellSize);
          var r = Math.floor((y - min) / cellSize);
          return _this.isDark(r, c) ? 0 : 1;
        } else {
          return 1;
        }
      });
    };
    _this.createImgTag = function (cellSize, margin, alt) {
      cellSize = cellSize || 2;
      margin = typeof margin == "undefined" ? cellSize * 4 : margin;
      var size = _this.getModuleCount() * cellSize + margin * 2;
      var img = "";
      img += "<img";
      img += ' src="';
      img += _this.createDataURL(cellSize, margin);
      img += '"';
      img += ' width="';
      img += size;
      img += '"';
      img += ' height="';
      img += size;
      img += '"';
      if (alt) {
        img += ' alt="';
        img += escapeXml(alt);
        img += '"';
      }
      img += "/>";
      return img;
    };
    var escapeXml = function escapeXml(s) {
      var escaped = "";
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charAt(i);
        switch (c) {
          case "<":
            escaped += "&lt;";
            break;
          case ">":
            escaped += "&gt;";
            break;
          case "&":
            escaped += "&amp;";
            break;
          case '"':
            escaped += "&quot;";
            break;
          default:
            escaped += c;
            break;
        }
      }
      return escaped;
    };
    var _createHalfASCII = function _createHalfASCII(margin) {
      var cellSize = 1;
      margin = typeof margin == "undefined" ? cellSize * 2 : margin;
      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;
      var y, x, r1, r2, p;
      var blocks = {
        "\u2588\u2588": "\u2588",
        "\u2588 ": "\u2580",
        " \u2588": "\u2584",
        "  ": " "
      };
      var blocksLastLineNoMargin = {
        "\u2588\u2588": "\u2580",
        "\u2588 ": "\u2580",
        " \u2588": " ",
        "  ": " "
      };
      var ascii = "";
      for (y = 0; y < size; y += 2) {
        r1 = Math.floor((y - min) / cellSize);
        r2 = Math.floor((y + 1 - min) / cellSize);
        for (x = 0; x < size; x += 1) {
          p = "\u2588";
          if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
            p = " ";
          }
          if (min <= x && x < max && min <= y + 1 && y + 1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
            p += " ";
          } else {
            p += "\u2588";
          }
          ascii += margin < 1 && y + 1 >= max ? blocksLastLineNoMargin[p] : blocks[p];
        }
        ascii += "\n";
      }
      if (size % 2 && margin > 0) {
        return ascii.substring(0, ascii.length - size - 1) + Array(size + 1).join("\u2580");
      }
      return ascii.substring(0, ascii.length - 1);
    };
    _this.createASCII = function (cellSize, margin) {
      cellSize = cellSize || 1;
      if (cellSize < 2) {
        return _createHalfASCII(margin);
      }
      cellSize -= 1;
      margin = typeof margin == "undefined" ? cellSize * 2 : margin;
      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;
      var y, x, r, p;
      var white = Array(cellSize + 1).join("\u2588\u2588");
      var black = Array(cellSize + 1).join("  ");
      var ascii = "";
      var line = "";
      for (y = 0; y < size; y += 1) {
        r = Math.floor((y - min) / cellSize);
        line = "";
        for (x = 0; x < size; x += 1) {
          p = 1;
          if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
            p = 0;
          }
          line += p ? white : black;
        }
        for (r = 0; r < cellSize; r += 1) {
          ascii += line + "\n";
        }
      }
      return ascii.substring(0, ascii.length - 1);
    };
    _this.renderTo2dContext = function (context, cellSize) {
      cellSize = cellSize || 2;
      var length = _this.getModuleCount();
      for (var row = 0; row < length; row++) {
        for (var col = 0; col < length; col++) {
          context.fillStyle = _this.isDark(row, col) ? "black" : "white";
          context.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
        }
      }
    };
    return _this;
  };
  qrcode.stringToBytes = function (s) {
    var bytes = [];
    for (var i = 0; i < s.length; i += 1) {
      var c = s.charCodeAt(i);
      bytes.push(c & 255);
    }
    return bytes;
  };
  qrcode.createStringToBytes = function (unicodeData, numChars) {
    var unicodeMap = function () {
      var bin = base64DecodeInputStream(unicodeData);
      var read = function read() {
        var b = bin.read();
        if (b == -1) throw "eof";
        return b;
      };
      var count = 0;
      var unicodeMap2 = {};
      while (true) {
        var b0 = bin.read();
        if (b0 == -1) break;
        var b1 = read();
        var b2 = read();
        var b3 = read();
        var k = String.fromCharCode(b0 << 8 | b1);
        var v = b2 << 8 | b3;
        unicodeMap2[k] = v;
        count += 1;
      }
      if (count != numChars) {
        throw count + " != " + numChars;
      }
      return unicodeMap2;
    }();
    var unknownChar = "?".charCodeAt(0);
    return function (s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        if (c < 128) {
          bytes.push(c);
        } else {
          var b = unicodeMap[s.charAt(i)];
          if (typeof b == "number") {
            if ((b & 255) == b) {
              bytes.push(b);
            } else {
              bytes.push(b >>> 8);
              bytes.push(b & 255);
            }
          } else {
            bytes.push(unknownChar);
          }
        }
      }
      return bytes;
    };
  };
  var QRMode = {
    MODE_NUMBER: 1 << 0,
    MODE_ALPHA_NUM: 1 << 1,
    MODE_8BIT_BYTE: 1 << 2,
    MODE_KANJI: 1 << 3
  };
  var QRErrorCorrectionLevel = {
    L: 1,
    M: 0,
    Q: 3,
    H: 2
  };
  var QRMaskPattern = {
    PATTERN000: 0,
    PATTERN001: 1,
    PATTERN010: 2,
    PATTERN011: 3,
    PATTERN100: 4,
    PATTERN101: 5,
    PATTERN110: 6,
    PATTERN111: 7
  };
  var QRUtil = function () {
    var PATTERN_POSITION_TABLE = [[], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50], [6, 30, 54], [6, 32, 58], [6, 34, 62], [6, 26, 46, 66], [6, 26, 48, 70], [6, 26, 50, 74], [6, 30, 54, 78], [6, 30, 56, 82], [6, 30, 58, 86], [6, 34, 62, 90], [6, 28, 50, 72, 94], [6, 26, 50, 74, 98], [6, 30, 54, 78, 102], [6, 28, 54, 80, 106], [6, 32, 58, 84, 110], [6, 30, 58, 86, 114], [6, 34, 62, 90, 118], [6, 26, 50, 74, 98, 122], [6, 30, 54, 78, 102, 126], [6, 26, 52, 78, 104, 130], [6, 30, 56, 82, 108, 134], [6, 34, 60, 86, 112, 138], [6, 30, 58, 86, 114, 142], [6, 34, 62, 90, 118, 146], [6, 30, 54, 78, 102, 126, 150], [6, 24, 50, 76, 102, 128, 154], [6, 28, 54, 80, 106, 132, 158], [6, 32, 58, 84, 110, 136, 162], [6, 26, 54, 82, 110, 138, 166], [6, 30, 58, 86, 114, 142, 170]];
    var G15 = 1 << 10 | 1 << 8 | 1 << 5 | 1 << 4 | 1 << 2 | 1 << 1 | 1 << 0;
    var G18 = 1 << 12 | 1 << 11 | 1 << 10 | 1 << 9 | 1 << 8 | 1 << 5 | 1 << 2 | 1 << 0;
    var G15_MASK = 1 << 14 | 1 << 12 | 1 << 10 | 1 << 4 | 1 << 1;
    var _this = {};
    var getBCHDigit = function getBCHDigit(data) {
      var digit = 0;
      while (data != 0) {
        digit += 1;
        data >>>= 1;
      }
      return digit;
    };
    _this.getBCHTypeInfo = function (data) {
      var d = data << 10;
      while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
        d ^= G15 << getBCHDigit(d) - getBCHDigit(G15);
      }
      return (data << 10 | d) ^ G15_MASK;
    };
    _this.getBCHTypeNumber = function (data) {
      var d = data << 12;
      while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
        d ^= G18 << getBCHDigit(d) - getBCHDigit(G18);
      }
      return data << 12 | d;
    };
    _this.getPatternPosition = function (typeNumber) {
      return PATTERN_POSITION_TABLE[typeNumber - 1];
    };
    _this.getMaskFunction = function (maskPattern) {
      switch (maskPattern) {
        case QRMaskPattern.PATTERN000:
          return function (i, j) {
            return (i + j) % 2 == 0;
          };
        case QRMaskPattern.PATTERN001:
          return function (i, j) {
            return i % 2 == 0;
          };
        case QRMaskPattern.PATTERN010:
          return function (i, j) {
            return j % 3 == 0;
          };
        case QRMaskPattern.PATTERN011:
          return function (i, j) {
            return (i + j) % 3 == 0;
          };
        case QRMaskPattern.PATTERN100:
          return function (i, j) {
            return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 == 0;
          };
        case QRMaskPattern.PATTERN101:
          return function (i, j) {
            return i * j % 2 + i * j % 3 == 0;
          };
        case QRMaskPattern.PATTERN110:
          return function (i, j) {
            return (i * j % 2 + i * j % 3) % 2 == 0;
          };
        case QRMaskPattern.PATTERN111:
          return function (i, j) {
            return (i * j % 3 + (i + j) % 2) % 2 == 0;
          };
        default:
          throw "bad maskPattern:" + maskPattern;
      }
    };
    _this.getErrorCorrectPolynomial = function (errorCorrectLength) {
      var a = _qrPolynomial([1], 0);
      for (var i = 0; i < errorCorrectLength; i += 1) {
        a = a.multiply(_qrPolynomial([1, QRMath.gexp(i)], 0));
      }
      return a;
    };
    _this.getLengthInBits = function (mode, type) {
      if (1 <= type && type < 10) {
        switch (mode) {
          case QRMode.MODE_NUMBER:
            return 10;
          case QRMode.MODE_ALPHA_NUM:
            return 9;
          case QRMode.MODE_8BIT_BYTE:
            return 8;
          case QRMode.MODE_KANJI:
            return 8;
          default:
            throw "mode:" + mode;
        }
      } else if (type < 27) {
        switch (mode) {
          case QRMode.MODE_NUMBER:
            return 12;
          case QRMode.MODE_ALPHA_NUM:
            return 11;
          case QRMode.MODE_8BIT_BYTE:
            return 16;
          case QRMode.MODE_KANJI:
            return 10;
          default:
            throw "mode:" + mode;
        }
      } else if (type < 41) {
        switch (mode) {
          case QRMode.MODE_NUMBER:
            return 14;
          case QRMode.MODE_ALPHA_NUM:
            return 13;
          case QRMode.MODE_8BIT_BYTE:
            return 16;
          case QRMode.MODE_KANJI:
            return 12;
          default:
            throw "mode:" + mode;
        }
      } else {
        throw "type:" + type;
      }
    };
    _this.getLostPoint = function (qrcode2) {
      var moduleCount = qrcode2.getModuleCount();
      var lostPoint = 0;
      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount; col += 1) {
          var sameCount = 0;
          var dark = qrcode2.isDark(row, col);
          for (var r = -1; r <= 1; r += 1) {
            if (row + r < 0 || moduleCount <= row + r) {
              continue;
            }
            for (var c = -1; c <= 1; c += 1) {
              if (col + c < 0 || moduleCount <= col + c) {
                continue;
              }
              if (r == 0 && c == 0) {
                continue;
              }
              if (dark == qrcode2.isDark(row + r, col + c)) {
                sameCount += 1;
              }
            }
          }
          if (sameCount > 5) {
            lostPoint += 3 + sameCount - 5;
          }
        }
      }
      ;
      for (var _row = 0; _row < moduleCount - 1; _row += 1) {
        for (var _col = 0; _col < moduleCount - 1; _col += 1) {
          var count = 0;
          if (qrcode2.isDark(_row, _col)) count += 1;
          if (qrcode2.isDark(_row + 1, _col)) count += 1;
          if (qrcode2.isDark(_row, _col + 1)) count += 1;
          if (qrcode2.isDark(_row + 1, _col + 1)) count += 1;
          if (count == 0 || count == 4) {
            lostPoint += 3;
          }
        }
      }
      for (var _row2 = 0; _row2 < moduleCount; _row2 += 1) {
        for (var _col2 = 0; _col2 < moduleCount - 6; _col2 += 1) {
          if (qrcode2.isDark(_row2, _col2) && !qrcode2.isDark(_row2, _col2 + 1) && qrcode2.isDark(_row2, _col2 + 2) && qrcode2.isDark(_row2, _col2 + 3) && qrcode2.isDark(_row2, _col2 + 4) && !qrcode2.isDark(_row2, _col2 + 5) && qrcode2.isDark(_row2, _col2 + 6)) {
            lostPoint += 40;
          }
        }
      }
      for (var _col3 = 0; _col3 < moduleCount; _col3 += 1) {
        for (var _row3 = 0; _row3 < moduleCount - 6; _row3 += 1) {
          if (qrcode2.isDark(_row3, _col3) && !qrcode2.isDark(_row3 + 1, _col3) && qrcode2.isDark(_row3 + 2, _col3) && qrcode2.isDark(_row3 + 3, _col3) && qrcode2.isDark(_row3 + 4, _col3) && !qrcode2.isDark(_row3 + 5, _col3) && qrcode2.isDark(_row3 + 6, _col3)) {
            lostPoint += 40;
          }
        }
      }
      var darkCount = 0;
      for (var _col4 = 0; _col4 < moduleCount; _col4 += 1) {
        for (var _row4 = 0; _row4 < moduleCount; _row4 += 1) {
          if (qrcode2.isDark(_row4, _col4)) {
            darkCount += 1;
          }
        }
      }
      var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
      lostPoint += ratio * 10;
      return lostPoint;
    };
    return _this;
  }();
  var QRMath = function () {
    var EXP_TABLE = new Array(256);
    var LOG_TABLE = new Array(256);
    for (var i = 0; i < 8; i += 1) {
      EXP_TABLE[i] = 1 << i;
    }
    for (var _i9 = 8; _i9 < 256; _i9 += 1) {
      EXP_TABLE[_i9] = EXP_TABLE[_i9 - 4] ^ EXP_TABLE[_i9 - 5] ^ EXP_TABLE[_i9 - 6] ^ EXP_TABLE[_i9 - 8];
    }
    for (var _i0 = 0; _i0 < 255; _i0 += 1) {
      LOG_TABLE[EXP_TABLE[_i0]] = _i0;
    }
    var _this = {};
    _this.glog = function (n) {
      if (n < 1) {
        throw "glog(" + n + ")";
      }
      return LOG_TABLE[n];
    };
    _this.gexp = function (n) {
      while (n < 0) {
        n += 255;
      }
      while (n >= 256) {
        n -= 255;
      }
      return EXP_TABLE[n];
    };
    return _this;
  }();
  var _qrPolynomial = function qrPolynomial(num, shift) {
    if (typeof num.length == "undefined") {
      throw num.length + "/" + shift;
    }
    var _num = function () {
      var offset2 = 0;
      while (offset2 < num.length && num[offset2] == 0) {
        offset2 += 1;
      }
      var _num2 = new Array(num.length - offset2 + shift);
      for (var i = 0; i < num.length - offset2; i += 1) {
        _num2[i] = num[i + offset2];
      }
      return _num2;
    }();
    var _this = {};
    _this.getAt = function (index) {
      return _num[index];
    };
    _this.getLength = function () {
      return _num.length;
    };
    _this.multiply = function (e) {
      var num2 = new Array(_this.getLength() + e.getLength() - 1);
      for (var i = 0; i < _this.getLength(); i += 1) {
        for (var j = 0; j < e.getLength(); j += 1) {
          num2[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i)) + QRMath.glog(e.getAt(j)));
        }
      }
      return _qrPolynomial(num2, 0);
    };
    _this.mod = function (e) {
      if (_this.getLength() - e.getLength() < 0) {
        return _this;
      }
      var ratio = QRMath.glog(_this.getAt(0)) - QRMath.glog(e.getAt(0));
      var num2 = new Array(_this.getLength());
      for (var i = 0; i < _this.getLength(); i += 1) {
        num2[i] = _this.getAt(i);
      }
      for (var _i1 = 0; _i1 < e.getLength(); _i1 += 1) {
        num2[_i1] ^= QRMath.gexp(QRMath.glog(e.getAt(_i1)) + ratio);
      }
      return _qrPolynomial(num2, 0).mod(e);
    };
    return _this;
  };
  var QRRSBlock = function () {
    var RS_BLOCK_TABLE = [[1, 26, 19], [1, 26, 16], [1, 26, 13], [1, 26, 9], [1, 44, 34], [1, 44, 28], [1, 44, 22], [1, 44, 16], [1, 70, 55], [1, 70, 44], [2, 35, 17], [2, 35, 13], [1, 100, 80], [2, 50, 32], [2, 50, 24], [4, 25, 9], [1, 134, 108], [2, 67, 43], [2, 33, 15, 2, 34, 16], [2, 33, 11, 2, 34, 12], [2, 86, 68], [4, 43, 27], [4, 43, 19], [4, 43, 15], [2, 98, 78], [4, 49, 31], [2, 32, 14, 4, 33, 15], [4, 39, 13, 1, 40, 14], [2, 121, 97], [2, 60, 38, 2, 61, 39], [4, 40, 18, 2, 41, 19], [4, 40, 14, 2, 41, 15], [2, 146, 116], [3, 58, 36, 2, 59, 37], [4, 36, 16, 4, 37, 17], [4, 36, 12, 4, 37, 13], [2, 86, 68, 2, 87, 69], [4, 69, 43, 1, 70, 44], [6, 43, 19, 2, 44, 20], [6, 43, 15, 2, 44, 16], [4, 101, 81], [1, 80, 50, 4, 81, 51], [4, 50, 22, 4, 51, 23], [3, 36, 12, 8, 37, 13], [2, 116, 92, 2, 117, 93], [6, 58, 36, 2, 59, 37], [4, 46, 20, 6, 47, 21], [7, 42, 14, 4, 43, 15], [4, 133, 107], [8, 59, 37, 1, 60, 38], [8, 44, 20, 4, 45, 21], [12, 33, 11, 4, 34, 12], [3, 145, 115, 1, 146, 116], [4, 64, 40, 5, 65, 41], [11, 36, 16, 5, 37, 17], [11, 36, 12, 5, 37, 13], [5, 109, 87, 1, 110, 88], [5, 65, 41, 5, 66, 42], [5, 54, 24, 7, 55, 25], [11, 36, 12, 7, 37, 13], [5, 122, 98, 1, 123, 99], [7, 73, 45, 3, 74, 46], [15, 43, 19, 2, 44, 20], [3, 45, 15, 13, 46, 16], [1, 135, 107, 5, 136, 108], [10, 74, 46, 1, 75, 47], [1, 50, 22, 15, 51, 23], [2, 42, 14, 17, 43, 15], [5, 150, 120, 1, 151, 121], [9, 69, 43, 4, 70, 44], [17, 50, 22, 1, 51, 23], [2, 42, 14, 19, 43, 15], [3, 141, 113, 4, 142, 114], [3, 70, 44, 11, 71, 45], [17, 47, 21, 4, 48, 22], [9, 39, 13, 16, 40, 14], [3, 135, 107, 5, 136, 108], [3, 67, 41, 13, 68, 42], [15, 54, 24, 5, 55, 25], [15, 43, 15, 10, 44, 16], [4, 144, 116, 4, 145, 117], [17, 68, 42], [17, 50, 22, 6, 51, 23], [19, 46, 16, 6, 47, 17], [2, 139, 111, 7, 140, 112], [17, 74, 46], [7, 54, 24, 16, 55, 25], [34, 37, 13], [4, 151, 121, 5, 152, 122], [4, 75, 47, 14, 76, 48], [11, 54, 24, 14, 55, 25], [16, 45, 15, 14, 46, 16], [6, 147, 117, 4, 148, 118], [6, 73, 45, 14, 74, 46], [11, 54, 24, 16, 55, 25], [30, 46, 16, 2, 47, 17], [8, 132, 106, 4, 133, 107], [8, 75, 47, 13, 76, 48], [7, 54, 24, 22, 55, 25], [22, 45, 15, 13, 46, 16], [10, 142, 114, 2, 143, 115], [19, 74, 46, 4, 75, 47], [28, 50, 22, 6, 51, 23], [33, 46, 16, 4, 47, 17], [8, 152, 122, 4, 153, 123], [22, 73, 45, 3, 74, 46], [8, 53, 23, 26, 54, 24], [12, 45, 15, 28, 46, 16], [3, 147, 117, 10, 148, 118], [3, 73, 45, 23, 74, 46], [4, 54, 24, 31, 55, 25], [11, 45, 15, 31, 46, 16], [7, 146, 116, 7, 147, 117], [21, 73, 45, 7, 74, 46], [1, 53, 23, 37, 54, 24], [19, 45, 15, 26, 46, 16], [5, 145, 115, 10, 146, 116], [19, 75, 47, 10, 76, 48], [15, 54, 24, 25, 55, 25], [23, 45, 15, 25, 46, 16], [13, 145, 115, 3, 146, 116], [2, 74, 46, 29, 75, 47], [42, 54, 24, 1, 55, 25], [23, 45, 15, 28, 46, 16], [17, 145, 115], [10, 74, 46, 23, 75, 47], [10, 54, 24, 35, 55, 25], [19, 45, 15, 35, 46, 16], [17, 145, 115, 1, 146, 116], [14, 74, 46, 21, 75, 47], [29, 54, 24, 19, 55, 25], [11, 45, 15, 46, 46, 16], [13, 145, 115, 6, 146, 116], [14, 74, 46, 23, 75, 47], [44, 54, 24, 7, 55, 25], [59, 46, 16, 1, 47, 17], [12, 151, 121, 7, 152, 122], [12, 75, 47, 26, 76, 48], [39, 54, 24, 14, 55, 25], [22, 45, 15, 41, 46, 16], [6, 151, 121, 14, 152, 122], [6, 75, 47, 34, 76, 48], [46, 54, 24, 10, 55, 25], [2, 45, 15, 64, 46, 16], [17, 152, 122, 4, 153, 123], [29, 74, 46, 14, 75, 47], [49, 54, 24, 10, 55, 25], [24, 45, 15, 46, 46, 16], [4, 152, 122, 18, 153, 123], [13, 74, 46, 32, 75, 47], [48, 54, 24, 14, 55, 25], [42, 45, 15, 32, 46, 16], [20, 147, 117, 4, 148, 118], [40, 75, 47, 7, 76, 48], [43, 54, 24, 22, 55, 25], [10, 45, 15, 67, 46, 16], [19, 148, 118, 6, 149, 119], [18, 75, 47, 31, 76, 48], [34, 54, 24, 34, 55, 25], [20, 45, 15, 61, 46, 16]];
    var qrRSBlock = function qrRSBlock(totalCount, dataCount) {
      var _this2 = {};
      _this2.totalCount = totalCount;
      _this2.dataCount = dataCount;
      return _this2;
    };
    var _this = {};
    var getRsBlockTable = function getRsBlockTable(typeNumber, errorCorrectionLevel) {
      switch (errorCorrectionLevel) {
        case QRErrorCorrectionLevel.L:
          return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
        case QRErrorCorrectionLevel.M:
          return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
        case QRErrorCorrectionLevel.Q:
          return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
        case QRErrorCorrectionLevel.H:
          return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
        default:
          return void 0;
      }
    };
    _this.getRSBlocks = function (typeNumber, errorCorrectionLevel) {
      var rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);
      if (typeof rsBlock == "undefined") {
        throw "bad rs block @ typeNumber:" + typeNumber + "/errorCorrectionLevel:" + errorCorrectionLevel;
      }
      var length = rsBlock.length / 3;
      var list = [];
      for (var i = 0; i < length; i += 1) {
        var count = rsBlock[i * 3 + 0];
        var totalCount = rsBlock[i * 3 + 1];
        var dataCount = rsBlock[i * 3 + 2];
        for (var j = 0; j < count; j += 1) {
          list.push(qrRSBlock(totalCount, dataCount));
        }
      }
      return list;
    };
    return _this;
  }();
  var qrBitBuffer = function qrBitBuffer() {
    var _buffer = [];
    var _length = 0;
    var _this = {};
    _this.getBuffer = function () {
      return _buffer;
    };
    _this.getAt = function (index) {
      var bufIndex = Math.floor(index / 8);
      return (_buffer[bufIndex] >>> 7 - index % 8 & 1) == 1;
    };
    _this.put = function (num, length) {
      for (var i = 0; i < length; i += 1) {
        _this.putBit((num >>> length - i - 1 & 1) == 1);
      }
    };
    _this.getLengthInBits = function () {
      return _length;
    };
    _this.putBit = function (bit) {
      var bufIndex = Math.floor(_length / 8);
      if (_buffer.length <= bufIndex) {
        _buffer.push(0);
      }
      if (bit) {
        _buffer[bufIndex] |= 128 >>> _length % 8;
      }
      _length += 1;
    };
    return _this;
  };
  var qrNumber = function qrNumber(data) {
    var _mode = QRMode.MODE_NUMBER;
    var _data = data;
    var _this = {};
    _this.getMode = function () {
      return _mode;
    };
    _this.getLength = function (buffer) {
      return _data.length;
    };
    _this.write = function (buffer) {
      var data2 = _data;
      var i = 0;
      while (i + 2 < data2.length) {
        buffer.put(strToNum(data2.substring(i, i + 3)), 10);
        i += 3;
      }
      if (i < data2.length) {
        if (data2.length - i == 1) {
          buffer.put(strToNum(data2.substring(i, i + 1)), 4);
        } else if (data2.length - i == 2) {
          buffer.put(strToNum(data2.substring(i, i + 2)), 7);
        }
      }
    };
    var strToNum = function strToNum(s) {
      var num = 0;
      for (var i = 0; i < s.length; i += 1) {
        num = num * 10 + chatToNum(s.charAt(i));
      }
      return num;
    };
    var chatToNum = function chatToNum(c) {
      if ("0" <= c && c <= "9") {
        return c.charCodeAt(0) - "0".charCodeAt(0);
      }
      throw "illegal char :" + c;
    };
    return _this;
  };
  var qrAlphaNum = function qrAlphaNum(data) {
    var _mode = QRMode.MODE_ALPHA_NUM;
    var _data = data;
    var _this = {};
    _this.getMode = function () {
      return _mode;
    };
    _this.getLength = function (buffer) {
      return _data.length;
    };
    _this.write = function (buffer) {
      var s = _data;
      var i = 0;
      while (i + 1 < s.length) {
        buffer.put(getCode(s.charAt(i)) * 45 + getCode(s.charAt(i + 1)), 11);
        i += 2;
      }
      if (i < s.length) {
        buffer.put(getCode(s.charAt(i)), 6);
      }
    };
    var getCode = function getCode(c) {
      if ("0" <= c && c <= "9") {
        return c.charCodeAt(0) - "0".charCodeAt(0);
      } else if ("A" <= c && c <= "Z") {
        return c.charCodeAt(0) - "A".charCodeAt(0) + 10;
      } else {
        switch (c) {
          case " ":
            return 36;
          case "$":
            return 37;
          case "%":
            return 38;
          case "*":
            return 39;
          case "+":
            return 40;
          case "-":
            return 41;
          case ".":
            return 42;
          case "/":
            return 43;
          case ":":
            return 44;
          default:
            throw "illegal char :" + c;
        }
      }
    };
    return _this;
  };
  var qr8BitByte = function qr8BitByte(data) {
    var _mode = QRMode.MODE_8BIT_BYTE;
    var _data = data;
    var _bytes = qrcode.stringToBytes(data);
    var _this = {};
    _this.getMode = function () {
      return _mode;
    };
    _this.getLength = function (buffer) {
      return _bytes.length;
    };
    _this.write = function (buffer) {
      for (var i = 0; i < _bytes.length; i += 1) {
        buffer.put(_bytes[i], 8);
      }
    };
    return _this;
  };
  var qrKanji = function qrKanji(data) {
    var _mode = QRMode.MODE_KANJI;
    var _data = data;
    var stringToBytes2 = qrcode.stringToBytes;
    !function (c, code) {
      var test = stringToBytes2(c);
      if (test.length != 2 || (test[0] << 8 | test[1]) != code) {
        throw "sjis not supported.";
      }
    }("\u53CB", 38726);
    var _bytes = stringToBytes2(data);
    var _this = {};
    _this.getMode = function () {
      return _mode;
    };
    _this.getLength = function (buffer) {
      return ~~(_bytes.length / 2);
    };
    _this.write = function (buffer) {
      var data2 = _bytes;
      var i = 0;
      while (i + 1 < data2.length) {
        var c = (255 & data2[i]) << 8 | 255 & data2[i + 1];
        if (33088 <= c && c <= 40956) {
          c -= 33088;
        } else if (57408 <= c && c <= 60351) {
          c -= 49472;
        } else {
          throw "illegal char at " + (i + 1) + "/" + c;
        }
        c = (c >>> 8 & 255) * 192 + (c & 255);
        buffer.put(c, 13);
        i += 2;
      }
      if (i < data2.length) {
        throw "illegal char at " + (i + 1);
      }
    };
    return _this;
  };
  var byteArrayOutputStream = function byteArrayOutputStream() {
    var _bytes = [];
    var _this = {};
    _this.writeByte = function (b) {
      _bytes.push(b & 255);
    };
    _this.writeShort = function (i) {
      _this.writeByte(i);
      _this.writeByte(i >>> 8);
    };
    _this.writeBytes = function (b, off, len) {
      off = off || 0;
      len = len || b.length;
      for (var i = 0; i < len; i += 1) {
        _this.writeByte(b[i + off]);
      }
    };
    _this.writeString = function (s) {
      for (var i = 0; i < s.length; i += 1) {
        _this.writeByte(s.charCodeAt(i));
      }
    };
    _this.toByteArray = function () {
      return _bytes;
    };
    _this.toString = function () {
      var s = "";
      s += "[";
      for (var i = 0; i < _bytes.length; i += 1) {
        if (i > 0) {
          s += ",";
        }
        s += _bytes[i];
      }
      s += "]";
      return s;
    };
    return _this;
  };
  var base64EncodeOutputStream = function base64EncodeOutputStream() {
    var _buffer = 0;
    var _buflen = 0;
    var _length = 0;
    var _base64 = "";
    var _this = {};
    var writeEncoded = function writeEncoded(b) {
      _base64 += String.fromCharCode(encode(b & 63));
    };
    var encode = function encode(n) {
      if (n < 0) {
        throw "n:" + n;
      } else if (n < 26) {
        return 65 + n;
      } else if (n < 52) {
        return 97 + (n - 26);
      } else if (n < 62) {
        return 48 + (n - 52);
      } else if (n == 62) {
        return 43;
      } else if (n == 63) {
        return 47;
      } else {
        throw "n:" + n;
      }
    };
    _this.writeByte = function (n) {
      _buffer = _buffer << 8 | n & 255;
      _buflen += 8;
      _length += 1;
      while (_buflen >= 6) {
        writeEncoded(_buffer >>> _buflen - 6);
        _buflen -= 6;
      }
    };
    _this.flush = function () {
      if (_buflen > 0) {
        writeEncoded(_buffer << 6 - _buflen);
        _buffer = 0;
        _buflen = 0;
      }
      if (_length % 3 != 0) {
        var padlen = 3 - _length % 3;
        for (var i = 0; i < padlen; i += 1) {
          _base64 += "=";
        }
      }
    };
    _this.toString = function () {
      return _base64;
    };
    return _this;
  };
  var base64DecodeInputStream = function base64DecodeInputStream(str) {
    var _str = str;
    var _pos = 0;
    var _buffer = 0;
    var _buflen = 0;
    var _this = {};
    _this.read = function () {
      while (_buflen < 8) {
        if (_pos >= _str.length) {
          if (_buflen == 0) {
            return -1;
          }
          throw "unexpected end of file./" + _buflen;
        }
        var c = _str.charAt(_pos);
        _pos += 1;
        if (c == "=") {
          _buflen = 0;
          return -1;
        } else if (c.match(/^\s$/)) {
          continue;
        }
        _buffer = _buffer << 6 | decode(c.charCodeAt(0));
        _buflen += 6;
      }
      var n = _buffer >>> _buflen - 8 & 255;
      _buflen -= 8;
      return n;
    };
    var decode = function decode(c) {
      if (65 <= c && c <= 90) {
        return c - 65;
      } else if (97 <= c && c <= 122) {
        return c - 97 + 26;
      } else if (48 <= c && c <= 57) {
        return c - 48 + 52;
      } else if (c == 43) {
        return 62;
      } else if (c == 47) {
        return 63;
      } else {
        throw "c:" + c;
      }
    };
    return _this;
  };
  var gifImage = function gifImage(width, height) {
    var _width = width;
    var _height = height;
    var _data = new Array(width * height);
    var _this = {};
    _this.setPixel = function (x, y, pixel) {
      _data[y * _width + x] = pixel;
    };
    _this.write = function (out) {
      out.writeString("GIF87a");
      out.writeShort(_width);
      out.writeShort(_height);
      out.writeByte(128);
      out.writeByte(0);
      out.writeByte(0);
      out.writeByte(0);
      out.writeByte(0);
      out.writeByte(0);
      out.writeByte(255);
      out.writeByte(255);
      out.writeByte(255);
      out.writeString(",");
      out.writeShort(0);
      out.writeShort(0);
      out.writeShort(_width);
      out.writeShort(_height);
      out.writeByte(0);
      var lzwMinCodeSize = 2;
      var raster = getLZWRaster(lzwMinCodeSize);
      out.writeByte(lzwMinCodeSize);
      var offset2 = 0;
      while (raster.length - offset2 > 255) {
        out.writeByte(255);
        out.writeBytes(raster, offset2, 255);
        offset2 += 255;
      }
      out.writeByte(raster.length - offset2);
      out.writeBytes(raster, offset2, raster.length - offset2);
      out.writeByte(0);
      out.writeString(";");
    };
    var bitOutputStream = function bitOutputStream(out) {
      var _out = out;
      var _bitLength = 0;
      var _bitBuffer = 0;
      var _this2 = {};
      _this2.write = function (data, length) {
        if (data >>> length != 0) {
          throw "length over";
        }
        while (_bitLength + length >= 8) {
          _out.writeByte(255 & (data << _bitLength | _bitBuffer));
          length -= 8 - _bitLength;
          data >>>= 8 - _bitLength;
          _bitBuffer = 0;
          _bitLength = 0;
        }
        _bitBuffer = data << _bitLength | _bitBuffer;
        _bitLength = _bitLength + length;
      };
      _this2.flush = function () {
        if (_bitLength > 0) {
          _out.writeByte(_bitBuffer);
        }
      };
      return _this2;
    };
    var getLZWRaster = function getLZWRaster(lzwMinCodeSize) {
      var clearCode = 1 << lzwMinCodeSize;
      var endCode = (1 << lzwMinCodeSize) + 1;
      var bitLength = lzwMinCodeSize + 1;
      var table = lzwTable();
      for (var i = 0; i < clearCode; i += 1) {
        table.add(String.fromCharCode(i));
      }
      table.add(String.fromCharCode(clearCode));
      table.add(String.fromCharCode(endCode));
      var byteOut = byteArrayOutputStream();
      var bitOut = bitOutputStream(byteOut);
      bitOut.write(clearCode, bitLength);
      var dataIndex = 0;
      var s = String.fromCharCode(_data[dataIndex]);
      dataIndex += 1;
      while (dataIndex < _data.length) {
        var c = String.fromCharCode(_data[dataIndex]);
        dataIndex += 1;
        if (table.contains(s + c)) {
          s = s + c;
        } else {
          bitOut.write(table.indexOf(s), bitLength);
          if (table.size() < 4095) {
            if (table.size() == 1 << bitLength) {
              bitLength += 1;
            }
            table.add(s + c);
          }
          s = c;
        }
      }
      bitOut.write(table.indexOf(s), bitLength);
      bitOut.write(endCode, bitLength);
      bitOut.flush();
      return byteOut.toByteArray();
    };
    var lzwTable = function lzwTable() {
      var _map = {};
      var _size = 0;
      var _this2 = {};
      _this2.add = function (key) {
        if (_this2.contains(key)) {
          throw "dup key:" + key;
        }
        _map[key] = _size;
        _size += 1;
      };
      _this2.size = function () {
        return _size;
      };
      _this2.indexOf = function (key) {
        return _map[key];
      };
      _this2.contains = function (key) {
        return typeof _map[key] != "undefined";
      };
      return _this2;
    };
    return _this;
  };
  var createDataURL = function createDataURL(width, height, getPixel) {
    var gif = gifImage(width, height);
    for (var y = 0; y < height; y += 1) {
      for (var x = 0; x < width; x += 1) {
        gif.setPixel(x, y, getPixel(x, y));
      }
    }
    var b = byteArrayOutputStream();
    gif.write(b);
    var base64 = base64EncodeOutputStream();
    var bytes = b.toByteArray();
    for (var i = 0; i < bytes.length; i += 1) {
      base64.writeByte(bytes[i]);
    }
    base64.flush();
    return "data:image/gif;base64," + base64;
  };
  var qrcode_default = qrcode;
  var stringToBytes = qrcode.stringToBytes;
  function menuScreen(title, itemsFn, crumb) {
    var root = el("div", "screen");
    if (crumb) root.appendChild(el("div", "crumb", crumb));
    root.appendChild(el("h1", "", title));
    var help = el("div", "mhelp");
    root.appendChild(help);
    var list = new VList({
      itemHeight: 80,
      height: 800,
      top: 170,
      left: 100,
      width: 1060,
      skip: function skip(it) {
        return it.type === "head";
      },
      render: function render(it, i, f) {
        var n = el("div", "mitem" + (it.type === "head" ? " head" : "") + (f ? " focus" : "") + (it.danger ? " danger" : ""));
        n.appendChild(el("div", "l ellipsis", it.label));
        if (it.value) {
          var v = el("div", "v ellipsis" + (it.arrows ? " arrows" : ""));
          v.appendChild(el("span", "vt", String(it.value())));
          n.appendChild(v);
        }
        return n;
      }
    });
    root.appendChild(list.el);
    var scr = {
      el: root,
      refresh: function refresh(keepFocus) {
        var items = itemsFn();
        list.setItems(items, keepFocus === false ? 0 : list.focus);
        var cur = list.current();
        help.textContent = cur && cur.help || "";
      },
      onKey: function onKey(k) {
        var cur = list.current();
        if (k === "up") list.move(-1);else if (k === "down") list.move(1);else if (k === "chup") list.move(-8);else if (k === "chdown") list.move(8);else if ((k === "left" || k === "right") && cur && cur.arrows) {
          cur.action(k === "left" ? -1 : 1);
          scr.refresh();
        } else if (k === "ok" && cur && cur.action) {
          cur.action(cur.arrows ? 1 : 0);
          if (scr.alive) scr.refresh();
        } else if (k === "back") pop(scr);
        var c2 = list.current();
        help.textContent = c2 && c2.help || "";
        return true;
      },
      onShow: function onShow() {
        scr.alive = true;
        app.nav.setVideoMode("hidden");
        scr.refresh(false);
      },
      onUncover: function onUncover() {
        app.nav.setVideoMode("hidden");
        scr.refresh();
      },
      onHide: function onHide() {
        scr.alive = false;
      }
    };
    onChange(function () {
      if (scr.alive && top() === scr) scr.refresh();
    });
    return scr;
  }
  function cycle(arr, cur, dir) {
    var i = arr.indexOf(cur);
    if (i < 0) i = 0;
    return arr[(i + dir + arr.length) % arr.length];
  }
  function formScreen(title, fields, values, onSave, crumb) {
    var root = el("div", "screen");
    if (crumb) root.appendChild(el("div", "crumb", crumb));
    root.appendChild(el("h1", "", title));
    var body = el("div");
    body.style.position = "absolute";
    body.style.left = "100px";
    body.style.top = "170px";
    body.style.width = "1100px";
    root.appendChild(body);
    var help = el("div", "mhelp");
    root.appendChild(help);
    var focus = 0;
    var rows = [];
    var editing = null;
    function visible() {
      return fields.filter(function (f) {
        return !f.show || f.show(values);
      });
    }
    function build2() {
      clear(body);
      rows = [];
      visible().forEach(function (f) {
        var r = el("div", "frow");
        r.appendChild(el("label", "", f.label));
        if (f.type === "choice") {
          var opts = el("div", "opts");
          f.options.forEach(function (o) {
            opts.appendChild(el("span", values[f.key] === o[0] ? "on" : "", o[1]));
          });
          r.appendChild(opts);
        } else {
          var inp = document.createElement("input");
          inp.type = "text";
          inp.setAttribute("dir", "auto");
          inp.value = values[f.key] || "";
          inp.placeholder = f.placeholder || "";
          inp.setAttribute("autocomplete", "off");
          inp.setAttribute("autocapitalize", "off");
          inp.setAttribute("spellcheck", "false");
          inp.addEventListener("blur", function () {
            values[f.key] = inp.value.trim();
            stopEdit();
          });
          inp.addEventListener("keydown", function (e) {
            if (e.keyCode === 13 || e.keyCode === 65376) {
              e.preventDefault();
              e.stopPropagation();
              inp.blur();
            } else if (e.keyCode === 65385 || e.keyCode === 10009 || e.keyCode === 27) {
              e.preventDefault();
              e.stopPropagation();
              inp.blur();
            } else if (e.keyCode === 38 || e.keyCode === 40) {
              e.preventDefault();
              e.stopPropagation();
              inp.blur();
              move(e.keyCode === 38 ? -1 : 1);
            }
          });
          r.appendChild(inp);
          r.input = inp;
        }
        r.field = f;
        body.appendChild(r);
        rows.push(r);
      });
      var btns = el("div");
      var save2 = el("div", "fbtn", t("Save"));
      var cancel = el("div", "fbtn", t("Cancel"));
      btns.appendChild(save2);
      btns.appendChild(cancel);
      body.appendChild(btns);
      rows.push(save2);
      rows.push(cancel);
      save2.isSave = true;
      cancel.isCancel = true;
      focus = Math.min(focus, rows.length - 1);
      draw();
    }
    function draw() {
      rows.forEach(function (r2, i) {
        var base = r2.field ? "frow" : "fbtn";
        r2.className = base + (i === focus ? " focus" : "") + (r2 === editing ? " editing" : "");
      });
      var r = rows[focus];
      help.textContent = r && r.field ? r.field.help || (r.field.type === "text" ? t("Press OK to type.") : t("Choose with left/right.")) : "";
    }
    function stopEdit() {
      editing = null;
      draw();
    }
    function move(d) {
      var f = focus + d;
      if (d > 0 && rows[focus] && rows[focus].isSave) f = focus + 2;
      if (d < 0 && rows[focus] && rows[focus].isCancel) f = focus - 2;
      focus = Math.max(0, Math.min(rows.length - 1, f));
      draw();
    }
    var scr = {
      el: root,
      onKey: function onKey(k) {
        if (editing) return true;
        var r = rows[focus];
        if (k === "up") move(-1);else if (k === "down") move(1);else if (k === "left" || k === "right") {
          if (r.field && r.field.type === "choice") {
            var vals = r.field.options.map(function (o) {
              return o[0];
            });
            values[r.field.key] = cycle(vals, values[r.field.key], k === "left" ? -1 : 1);
            build2();
          } else if (r.isSave && k === "right") {
            focus++;
            draw();
          } else if (r.isCancel && k === "left") {
            focus--;
            draw();
          }
        } else if (k === "ok") {
          if (r.isSave) {
            var err = onSave(values);
            if (err) toast(err, 4e3);else pop(scr);
          } else if (r.isCancel) pop(scr);else if (r.field.type === "choice") {
            var _vals = r.field.options.map(function (o) {
              return o[0];
            });
            values[r.field.key] = cycle(_vals, values[r.field.key], 1);
            build2();
          } else {
            editing = r;
            draw();
            r.input.focus();
            try {
              r.input.setSelectionRange(r.input.value.length, r.input.value.length);
            } catch (e) {}
          }
        } else if (k === "back") pop(scr);
        return true;
      },
      onShow: function onShow() {
        app.nav.setVideoMode("hidden");
        build2();
      },
      onUncover: function onUncover() {
        app.nav.setVideoMode("hidden");
      }
    };
    return scr;
  }
  var PL_FIELDS = [{
    key: "type",
    label: t("Type"),
    type: "choice",
    options: [["m3u", t("M3U link")], ["xtream", "Xtream Codes"]]
  }, {
    key: "name",
    label: t("Name"),
    type: "text",
    placeholder: t("My playlist")
  }, {
    key: "url",
    label: t("M3U URL"),
    type: "text",
    placeholder: "http://\u2026/playlist.m3u",
    show: function show(v) {
      return v.type === "m3u";
    }
  }, {
    key: "server",
    label: "Server",
    type: "text",
    placeholder: "http://server.com:8080",
    show: function show(v) {
      return v.type === "xtream";
    }
  }, {
    key: "user",
    label: t("Username"),
    type: "text",
    show: function show(v) {
      return v.type === "xtream";
    }
  }, {
    key: "pass",
    label: t("Password"),
    type: "text",
    show: function show(v) {
      return v.type === "xtream";
    }
  }, {
    key: "epg",
    label: t("EPG URL (optional)"),
    type: "text",
    placeholder: t("Leave empty to use the playlist\u2019s own"),
    help: t("XMLTV URL (.xml or .xml.gz). Separate several URLs with commas. Leave empty to use the URL in the playlist or the Xtream server\u2019s EPG.")
  }];
  function validate(v) {
    if (v.type === "m3u") {
      if (!/^https?:\/\//i.test(v.url || "")) return t("The M3U URL must start with http:// or https://");
    } else {
      if (!v.server) return t("Enter the server address");
      if (!v.user) return t("Enter the username");
    }
    return "";
  }
  function addPlaylist(data, activate) {
    for (var i = 0; i < settings.playlists.length; i++) {
      var p = settings.playlists[i];
      var same = data.type === "xtream" ? p.type === "xtream" && p.server === (data.server || "") && p.user === (data.user || "") : p.type === "m3u" && p.url === (data.url || "");
      if (same) {
        if (data.name) p.name = data.name;
        if (data.pass) p.pass = data.pass;
        if (data.epg) p.epg = data.epg;
        if (activate) settings.activeId = p.id;
        save();
        cacheDel("pl:" + p.id);
        return p;
      }
    }
    var def = {
      id: uid(),
      type: data.type === "xtream" ? "xtream" : "m3u",
      name: data.name || (data.type === "xtream" ? "Xtream" : t("Playlist")) + " " + (settings.playlists.length + 1),
      url: data.url || "",
      server: data.server || "",
      user: data.user || "",
      pass: data.pass || "",
      epg: data.epg || "",
      updatedAt: 0
    };
    settings.playlists.push(def);
    if (activate || settings.playlists.length === 1) settings.activeId = def.id;
    save();
    return def;
  }
  function openPlaylistForm(def, type) {
    var values = def ? JSON.parse(JSON.stringify(def)) : {
      type: type || "m3u",
      name: "",
      url: "",
      server: "",
      user: "",
      pass: "",
      epg: ""
    };
    push(formScreen(def ? t("Edit playlist") : t("Add playlist"), PL_FIELDS, values, function (v) {
      var err = validate(v);
      if (err) return err;
      if (def) {
        ["type", "name", "url", "server", "user", "pass", "epg"].forEach(function (k) {
          def[k] = v[k] || "";
        });
        save();
        cacheDel("pl:" + def.id);
        if (settings.activeId === def.id) app.nav.reload(true);
      } else {
        addPlaylist(v, true);
        app.nav.reload(true);
      }
      return "";
    }, t("Settings")));
  }
  function playlistMenu(def) {
    var active = settings.activeId === def.id;
    menuDialog(def.name, [!active && {
      label: t("Use this playlist"),
      action: function action() {
        settings.activeId = def.id;
        save();
        app.nav.reload(false);
      }
    }, {
      label: t("Refresh now"),
      action: function action() {
        if (!active) {
          settings.activeId = def.id;
          save();
        }
        app.nav.reload(true);
      }
    }, {
      label: t("Edit"),
      action: function action() {
        openPlaylistForm(def);
      }
    }, {
      label: t("Delete"),
      danger: true,
      action: function action() {
        dialog(t("Delete {name}?", {
          name: def.name
        }), t("Favorites and history for this playlist are deleted too."), [t("Delete"), t("Cancel")]).then(function (i) {
          if (i !== 0) return;
          settings.playlists = settings.playlists.filter(function (p) {
            return p.id !== def.id;
          });
          delete settings.favorites[def.id];
          delete settings.recent[def.id];
          delete settings.lastChannel[def.id];
          delete settings.hiddenGroups[def.id];
          delete settings.groupEdits[def.id];
          cacheDel("pl:" + def.id);
          if (active) settings.activeId = settings.playlists.length ? settings.playlists[0].id : "";
          save();
          if (active) app.nav.reload(false);
        });
      }
    }].filter(Boolean));
  }
  function lanUrl() {
    return net.info && net.info.lanOk && net.info.lan && net.info.lan[0] ? net.info.lan[0] : "";
  }
  function qrSvg(text) {
    var qr = qrcode_default(0, "M");
    qr.addData(text);
    qr.make();
    return qr.createSvgTag({
      cellSize: 8,
      margin: 0,
      scalable: true
    });
  }
  function phoneBox() {
    var box = el("div", "qrbox");
    var url = lanUrl();
    box.appendChild(el("h3", "", t("Add from your phone")));
    if (url) {
      box.appendChild(el("p", "", t("Scan the code with your phone (on the same Wi-Fi as the TV) and paste your playlist there.")));
      var q = el("div", "qr");
      q.innerHTML = qrSvg(url);
      box.appendChild(q);
      box.appendChild(el("div", "url", url));
    } else {
      box.className = "qrbox off";
      box.appendChild(el("p", "", net.service ? t("The phone page could not be started on the TV. Use the remote instead.") : t("The Luma service on the TV is not running, so the phone page is not available. Restart the app from TizenBrew.")));
    }
    return box;
  }
  function phoneDialog() {
    var back = el("div", "dlg-back");
    var box = phoneBox();
    box.style.left = "630px";
    box.style.top = "150px";
    back.appendChild(box);
    var scr = {
      el: back,
      onKey: function onKey(k) {
        if (k === "back" || k === "ok") pop(scr);
        return true;
      }
    };
    push(scr);
  }
  var ENGINES = [["auto", t("Automatic")], ["native", t("TV built-in")], ["hlsjs", "HLS.js"], ["mpegts", "mpegts.js"]];
  var AUTOPLAY = [["preview", t("Preview")], ["fullscreen", t("Full screen")], ["off", t("None")]];
  function labelOf(arr, v) {
    for (var i = 0; i < arr.length; i++) if (arr[i][0] === v) return arr[i][1];
    return arr[0][1];
  }
  function textSetting(title, key, help, after) {
    var values = {};
    values[key] = settings[key] || "";
    push(formScreen(title, [{
      key,
      label: title,
      type: "text",
      help
    }], values, function (v) {
      settings[key] = v[key] || "";
      save();
      if (after) after();
      return "";
    }, t("Settings")));
  }
  function epgStatusText() {
    if (epg.state === "loading") return t("Loading\u2026") + (epg.info && epg.info.bytes ? " (" + Math.round(epg.info.bytes / 1048576) + " MB)" : "");
    if (epg.state === "ready") return epg.info && epg.info.programmes ? t("{n} programmes", {
      n: epg.info.programmes
    }) : t("Ready");
    if (epg.state === "error") return t("Error: {error}", {
      error: epg.error
    });
    if (epg.state === "none") return t("No source");
    return "\u2013";
  }
  function findGroup(orig) {
    var gs = allGroups();
    for (var i = 0; i < gs.length; i++) if (gs[i].orig === orig) return gs[i];
    return null;
  }
  function renameGroupForm(orig) {
    var g = findGroup(orig);
    if (!g) return;
    var values = {
      name: g.name
    };
    push(formScreen(t("Rename group"), [{
      key: "name",
      label: t("New name"),
      type: "text",
      placeholder: orig,
      help: t("Original name: {name}. Leave empty to go back to the original name.", {
        name: orig
      })
    }], values, function (v) {
      renameGroup(orig, v.name);
      toast(t("The group is now called {name}", {
        name: v.name || orig
      }));
      return "";
    }, t("Edit groups")));
  }
  function channelEditor(orig) {
    push(menuScreen(t("Channels in {group}", {
      group: (findGroup(orig) || {}).name || orig
    }), function () {
      var g = findGroup(orig);
      if (!g) return [];
      var items = [{
        type: "head",
        label: t("{n} of {total} channels shown", {
          n: g.channels.length,
          total: g.all.length
        })
      }];
      g.all.forEach(function (c) {
        items.push({
          label: (settings.showNumbers ? c.num + "   " : "") + c.name,
          value: function value() {
            return isHiddenChannel(c) ? t("Removed") : t("Shown");
          },
          help: t("OK to remove the channel from the group or put it back."),
          action: function action() {
            setChannelHidden(c, !isHiddenChannel(c));
          }
        });
      });
      return items;
    }, t("Edit groups")));
  }
  function groupMenu(orig, onMove) {
    var g = findGroup(orig);
    if (!g) return;
    var items = [{
      label: t("Rename"),
      action: function action() {
        renameGroupForm(orig);
      }
    }, {
      label: t("Remove or restore channels"),
      action: function action() {
        channelEditor(orig);
      }
    }, onMove && {
      label: t("Move group"),
      action: onMove
    }, {
      label: g.hidden ? t("Show group again") : t("Hide group"),
      danger: !g.hidden,
      action: function action() {
        setGroupHidden(orig, !g.hidden);
      }
    }];
    if (g.name !== orig) items.splice(1, 0, {
      label: t("Restore original name ({name})", {
        name: orig
      }),
      action: function action() {
        renameGroup(orig, "");
      }
    });
    return menuDialog(g.name, items.filter(Boolean));
  }
  function openGroupEditor(startOrig, startMoving) {
    var root = el("div", "screen");
    root.appendChild(el("div", "crumb", t("Settings")));
    root.appendChild(el("h1", "", t("Edit groups")));
    var help = el("div", "mhelp");
    root.appendChild(help);
    var moving = startMoving ? startOrig : null;
    var list = new VList({
      itemHeight: 80,
      height: 800,
      top: 170,
      left: 100,
      width: 1060,
      skip: function skip(it) {
        return it.type === "head";
      },
      render: function render(it, i, f) {
        var n = el("div", "mitem" + (it.type === "head" ? " head" : "") + (f ? " focus" : "") + (moving && it.orig === moving ? " moving" : ""));
        if (it.type === "head") {
          n.appendChild(el("div", "l", it.label));
          return n;
        }
        if (it.reset) {
          n.appendChild(el("div", "l", it.label));
          return n;
        }
        n.appendChild(el("div", "l ellipsis", (moving === it.orig ? "\u21C5  " : "") + it.g.name + (it.g.name !== it.orig ? "   (" + it.orig + ")" : "")));
        var hiddenCount = it.g.all.length - it.g.channels.length;
        n.appendChild(el("div", "v", it.g.hidden ? t("Hidden") : t("{n} channels", {
          n: it.g.channels.length
        }) + (hiddenCount ? " \xB7 " + t("{n} removed", {
          n: hiddenCount
        }) : "")));
        return n;
      }
    });
    root.appendChild(list.el);
    function items() {
      var out = [{
        type: "head",
        label: t("Groups")
      }];
      allGroups().forEach(function (g) {
        out.push({
          orig: g.orig,
          g
        });
      });
      out.push({
        type: "head",
        label: t("Other")
      });
      out.push({
        reset: true,
        label: t("Restore original order")
      });
      return out;
    }
    function refresh(focusOrig) {
      var its = items();
      var f = list.focus;
      if (focusOrig) {
        for (var i = 0; i < its.length; i++) if (its[i].orig === focusOrig) f = i;
      }
      list.setItems(its, f);
      help.textContent = moving ? t("Move the group with up/down. Press OK or Back when you are done.") : t("OK to rename, remove channels, move or hide the group. The order and names apply to the guide and the channel list.");
    }
    var scr = {
      el: root,
      onKey: function onKey(k) {
        var cur = list.current();
        if (moving) {
          if (k === "up" || k === "down") {
            if (moveGroup(moving, k === "up" ? -1 : 1)) refresh(moving);
          } else if (k === "ok" || k === "back") {
            var m = moving;
            moving = null;
            refresh(m);
            toast(t("The order has been saved"));
          }
          return true;
        }
        if (k === "up") list.move(-1);else if (k === "down") list.move(1);else if (k === "chup") list.move(-8);else if (k === "chdown") list.move(8);else if (k === "ok" && cur) {
          if (cur.reset) {
            dialog(t("Restore the order?"), t("The groups are sorted as in the playlist. Names and removed channels are kept."), [t("Restore"), t("Cancel")]).then(function (i) {
              if (i === 0) {
                resetGroupOrder();
                refresh();
              }
            });
          } else if (cur.orig) {
            var orig = cur.orig;
            groupMenu(orig, function () {
              moving = orig;
              refresh(orig);
            });
          }
        } else if (k === "back") pop(scr);
        return true;
      },
      onShow: function onShow() {
        app.nav.setVideoMode("hidden");
        refresh(startOrig);
      },
      onUncover: function onUncover() {
        app.nav.setVideoMode("hidden");
        refresh();
      }
    };
    push(scr);
  }
  function openSettings() {
    push(menuScreen(t("Settings"), function () {
      var items = [{
        type: "head",
        label: t("Playlists")
      }];
      settings.playlists.forEach(function (def) {
        var active = settings.activeId === def.id;
        items.push({
          label: (active ? "\u25CF " : "\u25CB ") + def.name,
          value: function value() {
            var s = def.type === "xtream" ? "Xtream" : "M3U";
            if (active && app.model) s += " \xB7 " + t("{n} channels", {
              n: app.model.channels.length
            });
            if (def.updatedAt) s += " \xB7 " + fullDate(def.updatedAt) + " " + hhmm(def.updatedAt);
            return s;
          },
          help: active ? t("The playlist in use. OK to refresh, edit or delete.") : t("OK to switch to this playlist."),
          action: function action() {
            playlistMenu(def);
          }
        });
      });
      items.push({
        label: "+ " + t("Add playlist"),
        action: function action() {
          openPlaylistForm(null);
        },
        help: t("M3U link or Xtream Codes account.")
      });
      items.push({
        label: "+ " + t("Add from your phone"),
        action: phoneDialog,
        help: t("Shows a QR code. Fill in the details on your phone instead of with the remote.")
      });
      items.push({
        type: "head",
        label: t("TV guide (EPG)")
      });
      items.push({
        label: t("Status"),
        value: epgStatusText,
        help: t("OK to reload the TV guide now."),
        action: function action() {
          if (app.model) {
            loadEpg(app.model, true);
            toast(t("Reloading the TV guide"));
          }
        }
      });
      items.push({
        label: t("Time shift"),
        arrows: true,
        value: function value() {
          return (settings.epgOffset > 0 ? "+" : "") + settings.epgOffset + " h";
        },
        help: t("If the programme times are wrong, you can shift them here."),
        action: function action(d) {
          settings.epgOffset = Math.max(-12, Math.min(12, settings.epgOffset + (d || 1)));
          save();
          epg.cache = {};
        }
      });
      items.push({
        label: t("Days ahead"),
        arrows: true,
        value: function value() {
          return settings.epgDays === 1 ? t("1 day") : t("{n} days", {
            n: settings.epgDays
          });
        },
        help: t("More days use more memory on the TV. Start with 2."),
        action: function action(d) {
          settings.epgDays = Math.max(1, Math.min(7, settings.epgDays + (d || 1)));
          save();
        }
      });
      items.push({
        type: "head",
        label: t("Playback")
      });
      items.push({
        label: t("Player engine"),
        arrows: true,
        value: function value() {
          return labelOf(ENGINES, settings.engine);
        },
        help: t("Automatic tries the TV\u2019s built-in player first and switches to HLS.js or mpegts.js if the channel does not start."),
        action: function action(d) {
          settings.engine = cycle(ENGINES.map(function (e) {
            return e[0];
          }), settings.engine, d || 1);
          save();
        }
      });
      items.push({
        label: t("Xtream format"),
        arrows: true,
        value: function value() {
          return settings.xtreamFormat === "ts" ? "MPEG-TS (.ts)" : "HLS (.m3u8)";
        },
        help: t("HLS works best with the TV\u2019s built-in player. Try MPEG-TS if your provider does not support HLS."),
        action: function action() {
          settings.xtreamFormat = settings.xtreamFormat === "ts" ? "m3u8" : "ts";
          save();
        }
      });
      items.push({
        label: t("On start"),
        arrows: true,
        value: function value() {
          return labelOf(AUTOPLAY, settings.autoplay);
        },
        help: t("What happens with the last watched channel when the app starts."),
        action: function action(d) {
          settings.autoplay = cycle(AUTOPLAY.map(function (e) {
            return e[0];
          }), settings.autoplay, d || 1);
          save();
        }
      });
      items.push({
        label: "User-Agent",
        value: function value() {
          return settings.ua || t("Default");
        },
        help: t("Some providers require a specific User-Agent. Used when streams and playlists are loaded through the service."),
        action: function action() {
          textSetting("User-Agent", "ua", t("Leave empty for the default."), function () {
            net.ua = settings.ua;
          });
        }
      });
      items.push({
        type: "head",
        label: t("Appearance")
      });
      items.push({
        label: t("Language"),
        arrows: true,
        value: function value() {
          return labelOf(LANGUAGES, getLang());
        },
        help: t("The language of the app. The app restarts when you change it."),
        action: function action(d) {
          settings.lang = cycle(LANGUAGES.map(function (l) {
            return l[0];
          }), getLang(), d || 1);
          save();
          location.reload();
        }
      });
      items.push({
        label: t("Show channel numbers"),
        arrows: true,
        value: function value() {
          return settings.showNumbers ? t("On") : t("Off");
        },
        action: function action() {
          settings.showNumbers = !settings.showNumbers;
          save();
        }
      });
      items.push({
        label: t("Recently watched"),
        arrows: true,
        value: function value() {
          return recentOn() ? t("On") : t("Off");
        },
        help: t("Off: the app does not save which channels you watch, the list is cleared and the Recently watched group is not shown."),
        action: function action() {
          if (recentOn()) {
            dialog(t("Turn off Recently watched?"), t("The list is cleared and no channels are saved until you turn it on again."), [t("Turn off"), t("Cancel")]).then(function (i) {
              if (i === 0) setRecentEnabled(false);
            });
          } else setRecentEnabled(true);
        }
      });
      if (app.model && recentOn()) items.push({
        label: t("Clear recently watched"),
        value: function value() {
          return t("{n} channels", {
            n: listFor(settings.recent, app.def.id).length
          });
        },
        help: t("Empties the Recently watched list for this playlist. Favorites are not affected."),
        action: function action() {
          dialog(t("Clear recently watched?"), t("Favorites are not affected."), [t("Clear"), t("Cancel")]).then(function (i) {
            if (i === 0) clearRecent();
          });
        }
      });
      if (app.model) items.push({
        label: t("Edit groups"),
        value: function value() {
          return t("{n} groups", {
            n: allGroups().length
          });
        },
        action: function action() {
          openGroupEditor();
        },
        help: t("Rename groups, change their order, hide groups and remove channels from a group.")
      });
      items.push({
        type: "head",
        label: t("About")
      });
      items.push({
        label: "Luma IPTV",
        value: function value() {
          return "version 0.2.0";
        },
        help: t("Free IPTV player for TizenBrew. The app contains no channels \u2013 you use your own playlist.")
      });
      items.push({
        label: t("Service on the TV"),
        value: function value() {
          return net.service ? t("Running (v{v})", {
            v: net.info && net.info.version
          }) : t("Not running");
        },
        help: t("The service loads playlists and EPG for the app and makes the phone page possible. If it is not running: restart the app from TizenBrew.")
      });
      if (lanUrl()) items.push({
        label: t("Phone page"),
        value: function value() {
          return lanUrl();
        }
      });
      return items;
    }));
  }
  function openSearch() {
    var root = el("div", "screen search");
    root.appendChild(el("h1", "", t("Search channel")));
    var sbox = el("div", "sbox focus");
    var input = document.createElement("input");
    input.type = "text";
    input.setAttribute("dir", "auto");
    input.placeholder = t("Type a channel name\u2026");
    input.setAttribute("autocomplete", "off");
    sbox.appendChild(input);
    root.appendChild(sbox);
    var count = el("div", "count");
    root.appendChild(count);
    var list = new VList({
      itemHeight: 88,
      height: 700,
      top: 320,
      left: 100,
      width: 1720,
      render: function render(c, i, f) {
        var n = el("div", "citem" + (f ? " focus" : ""));
        n.appendChild(el("span", "num", String(c.num)));
        n.appendChild(logoImg(c.logo));
        var txt = el("div", "txt");
        txt.appendChild(el("div", "n ellipsis", c.name));
        var nn = nowNext(c);
        txt.appendChild(el("div", "p ellipsis", (nn.now ? hhmm(nn.now[0]) + "  " + nn.now[2] + "   \xB7   " : "") + displayGroup(c.group)));
        n.appendChild(txt);
        return n;
      }
    });
    list.focused = false;
    root.appendChild(list.el);
    var inInput = true;
    function update() {
      var res = search(input.value);
      list.setItems(res, 0);
      count.textContent = input.value ? t("{n} results", {
        n: res.length + (res.length >= 200 ? "+" : "")
      }) : "";
    }
    input.addEventListener("input", update);
    input.addEventListener("keydown", function (e) {
      if (e.keyCode === 13 || e.keyCode === 65376 || e.keyCode === 40) {
        e.preventDefault();
        e.stopPropagation();
        if (list.items.length) {
          input.blur();
          toList();
        }
      } else if (e.keyCode === 10009 || e.keyCode === 27 || e.keyCode === 65385) {
        e.preventDefault();
        e.stopPropagation();
        input.blur();
        if (!list.items.length) pop(scr);
      }
    });
    function toList() {
      inInput = false;
      sbox.className = "sbox";
      list.focused = true;
      list.render();
    }
    function toInput() {
      inInput = true;
      sbox.className = "sbox focus";
      list.focused = false;
      list.render();
      input.focus();
    }
    var scr = {
      el: root,
      onKey: function onKey(k) {
        if (inInput) {
          if (k === "ok") input.focus();else if (k === "down" && list.items.length) toList();else if (k === "back") pop(scr);
          return true;
        }
        if (k === "up") {
          if (!list.move(-1)) toInput();
        } else if (k === "down") list.move(1);else if (k === "chup") list.move(-7);else if (k === "chdown") list.move(7);else if (k === "ok") {
          var c = list.current();
          if (c) {
            if (channelsIn(app.groupKey).indexOf(c) < 0) app.groupKey = "all";
            pop(scr);
            playChannel(c);
            app.nav.openFullscreen();
          }
        } else if (k === "back") toInput();
        return true;
      },
      onShow: function onShow() {
        app.nav.setVideoMode("hidden");
        setTimeout(function () {
          input.focus();
        }, 50);
      }
    };
    push(scr);
  }
  function welcomeScreen() {
    var root = el("div", "screen welcome");
    var brand = el("div", "brand");
    brand.innerHTML = "Luma <span>IPTV</span>";
    root.appendChild(brand);
    root.appendChild(el("div", "sub", t("Free IPTV player for your Samsung TV. Add your own playlist to get started \u2013 the app contains no channels.")));
    var err = el("div", "err");
    root.appendChild(err);
    var boxEl = phoneBox();
    root.appendChild(boxEl);
    var list = new VList({
      itemHeight: 84,
      height: 420,
      top: 520,
      left: 100,
      width: 820,
      render: function render(it, i, f) {
        var n = el("div", "mitem" + (f ? " focus" : ""));
        n.appendChild(el("div", "l", it.label));
        return n;
      }
    });
    root.appendChild(list.el);
    var scr = {
      el: root,
      refresh: function refresh() {
        var items = [];
        var def = app.def;
        if (app.loadError && def) {
          err.textContent = t("The playlist \u201C{name}\u201D could not be loaded: {error}", {
            name: def.name,
            error: app.loadError
          });
          items.push({
            label: t("Try again"),
            action: function action() {
              app.nav.reload(true);
            }
          });
          items.push({
            label: t("Edit the playlist"),
            action: function action() {
              openPlaylistForm(def);
            }
          });
        } else {
          err.textContent = "";
        }
        items.push({
          label: t("Add M3U link"),
          action: function action() {
            openPlaylistForm(null, "m3u");
          }
        });
        items.push({
          label: t("Add Xtream Codes"),
          action: function action() {
            openPlaylistForm(null, "xtream");
          }
        });
        if (settings.playlists.length) items.push({
          label: t("Settings"),
          action: openSettings
        });
        list.setItems(items, 0);
        var nb = phoneBox();
        root.replaceChild(nb, boxEl);
        boxEl = nb;
      },
      onKey: function onKey(k) {
        if (k === "up") list.move(-1);else if (k === "down") list.move(1);else if (k === "ok") {
          var it = list.current();
          if (it) it.action();
        } else if (k === "back") app.nav.exit();
        return true;
      },
      onShow: function onShow() {
        app.nav.setVideoMode("hidden");
        scr.refresh();
      },
      onUncover: function onUncover() {
        app.nav.setVideoMode("hidden");
        scr.refresh();
      }
    };
    return scr;
  }
  var ROWS = 7;
  var ROW_H = 74;
  var WIN = 120 * 6e4;
  var TL_W = 1480;
  var PPM = TL_W / WIN;
  var HALF = 30 * 6e4;
  function floorHalf(t2) {
    return Math.floor(t2 / HALF) * HALF;
  }
  function createGuide() {
    var root = el("div", "guide");
    root.appendChild(el("div", "g-preview-frame"));
    var clock = el("div", "g-clock");
    var epgState = el("div", "g-epgstate");
    var info = el("div", "g-info");
    var timebar = el("div", "g-timebar");
    var rowsEl = el("div", "g-rows");
    var emptyEl = el("div", "g-empty");
    var hints = el("div", "hints");
    [["k-ok", t("OK"), t("Play \xB7 OK again = full screen")], ["k-red", "", t("Favorite")], ["k-green", "", t("Search")], ["k-yellow", "", t("Groups")], ["k-blue", "", t("Settings")], ["k-ok", t("Hold OK"), t("Channel menu")]].forEach(function (h) {
      var sp = el("span");
      sp.appendChild(el("i", h[0], h[1]));
      sp.appendChild(document.createTextNode(h[2]));
      hints.appendChild(sp);
    });
    [clock, epgState, info, timebar, rowsEl, emptyEl, hints].forEach(function (n) {
      root.appendChild(n);
    });
    var g = {
      el: root,
      row: 0,
      topRow: 0,
      focusTime: Date.now(),
      winStart: floorHalf(Date.now()),
      list: [],
      groupsPanel: null,
      numBuf: "",
      numTimer: null
    };
    function channels() {
      return g.list;
    }
    function focusedChannel() {
      return g.list[g.row] || null;
    }
    function progAt(list, t2) {
      if (!list) return null;
      for (var i = 0; i < list.length; i++) if (list[i][0] <= t2 && list[i][1] > t2) return list[i];
      return null;
    }
    function resetTime() {
      var now = Date.now();
      g.focusTime = now;
      g.winStart = floorHalf(now);
    }
    function ensureRowVisible() {
      if (g.row < g.topRow) g.topRow = g.row;
      if (g.row >= g.topRow + ROWS) g.topRow = g.row - ROWS + 1;
      g.topRow = clamp(g.topRow, 0, Math.max(0, g.list.length - ROWS));
    }
    function ensureTimeVisible() {
      var now = Date.now();
      var minStart = floorHalf(now) - HALF;
      while (g.focusTime >= g.winStart + WIN - 15 * 6e4) g.winStart += HALF;
      while (g.focusTime < g.winStart && g.winStart > minStart) g.winStart -= HALF;
      if (g.winStart < minStart) g.winStart = minStart;
    }
    function syncList(keepUid) {
      g.list = channelsIn(app.groupKey);
      var idx = -1;
      var uid2 = keepUid || app.playing && app.playing.uid;
      if (uid2) {
        for (var i = 0; i < g.list.length; i++) if (g.list[i].uid === uid2) {
          idx = i;
          break;
        }
      }
      g.row = idx >= 0 ? idx : clamp(g.row, 0, Math.max(0, g.list.length - 1));
      g.topRow = g.row - Math.floor(ROWS / 2);
      ensureRowVisible();
    }
    function renderClock() {
      var now = Date.now();
      clock.innerHTML = "";
      clock.appendChild(el("b", "", hhmm(now)));
      clock.appendChild(document.createTextNode(dayLabel(now)));
      var s = "";
      if (epg.state === "loading") s = t("Loading TV guide\u2026");else if (epg.state === "error") s = t("TV guide: {error}", {
        error: epg.error
      });else if (epg.state === "none") s = t("No TV guide (add an EPG URL in settings)");
      epgState.textContent = s;
    }
    function renderInfo() {
      clear(info);
      var c = focusedChannel();
      if (!c) return;
      var chan = el("div", "g-chan");
      chan.appendChild(logoImg(c.logo));
      if (settings.showNumbers) chan.appendChild(el("span", "num", String(c.num)));
      chan.appendChild(el("span", "name ellipsis", c.name));
      info.appendChild(chan);
      var list = programmes(c);
      var p = progAt(list, g.focusTime);
      var now = Date.now();
      if (p) {
        info.appendChild(el("div", "g-title ellipsis", p[2] || t("Untitled")));
        var meta = el("div", "g-meta");
        var live = p[0] <= now && p[1] > now;
        if (live) meta.appendChild(el("span", "live", t("NOW")));
        meta.appendChild(document.createTextNode(hhmm(p[0]) + " \u2013 " + hhmm(p[1]) + "   \xB7   " + t("{n} min", {
          n: Math.round((p[1] - p[0]) / 6e4)
        }) + "   \xB7   " + dayLabel(p[0]) + (p[4] ? "   \xB7   " + p[4] : "")));
        info.appendChild(meta);
        if (live) {
          var bar = el("div", "g-prog");
          var fill = el("div");
          fill.style.width = Math.round(100 * (now - p[0]) / (p[1] - p[0])) + "%";
          bar.appendChild(fill);
          info.appendChild(bar);
        }
        if (p[3]) info.appendChild(el("div", "g-desc", p[3]));
      } else {
        info.appendChild(el("div", "g-title ellipsis", c.name));
        info.appendChild(el("div", "g-meta", list ? t("No programme information") : epg.state === "ready" || epg.state === "loading" ? t("Loading programme information\u2026") : displayGroup(c.group)));
      }
    }
    function renderTimebar() {
      clear(timebar);
      var gn = el("div", "g-groupname ellipsis", groupName(app.groupKey) + "  (" + g.list.length + ")");
      timebar.appendChild(gn);
      for (var t2 = g.winStart; t2 < g.winStart + WIN; t2 += HALF) {
        var tick = el("div", "g-tick", hhmm(t2));
        tick.style.left = 400 + Math.round((t2 - g.winStart) * PPM) + "px";
        timebar.appendChild(tick);
      }
      timebar.appendChild(el("div", "g-day", dayLabel(g.winStart)));
    }
    function renderRows() {
      clear(rowsEl);
      var now = Date.now();
      var winEnd = g.winStart + WIN;
      for (var r = g.topRow; r < Math.min(g.list.length, g.topRow + ROWS); r++) {
        var c = g.list[r];
        var focusRow = r === g.row;
        var row = el("div", "g-row" + (focusRow ? " focus" : ""));
        row.style.top = (r - g.topRow) * ROW_H + "px";
        var ch = el("div", "g-ch");
        if (settings.showNumbers) ch.appendChild(el("span", "num", String(c.num)));
        ch.appendChild(logoImg(c.logo));
        ch.appendChild(el("span", "name ellipsis", c.name));
        if (isFav(c)) ch.appendChild(el("span", "fav", "\u2605"));
        if (app.playing && app.playing.uid === c.uid) ch.appendChild(el("span", "eq"));
        row.appendChild(ch);
        var progs = el("div", "g-progs");
        var list = programmes(c);
        var anyFocus = false;
        if (list && list.length) {
          for (var i = 0; i < list.length; i++) {
            var p = list[i];
            if (p[1] <= g.winStart || p[0] >= winEnd) continue;
            var x0 = Math.max(0, (p[0] - g.winStart) * PPM);
            var x1 = Math.min(TL_W, (p[1] - g.winStart) * PPM);
            if (x1 - x0 < 2) continue;
            var isFocus = focusRow && p[0] <= g.focusTime && p[1] > g.focusTime;
            if (isFocus) anyFocus = true;
            var cls = "g-p" + (isFocus ? " focus" : "") + (p[0] <= now && p[1] > now ? " now" : "") + (p[1] <= now ? " past" : "");
            var b = el("div", cls);
            b.style.left = Math.round(x0) + 2 + "px";
            b.style.width = Math.max(0, Math.round(x1 - x0) - 4) + "px";
            if (x1 - x0 > 40) {
              b.appendChild(el("div", "t ellipsis", p[2]));
              if (x1 - x0 > 150) b.appendChild(el("div", "s ellipsis", hhmm(p[0]) + " \u2013 " + hhmm(p[1])));
            }
            progs.appendChild(b);
          }
        }
        if (!list || !list.length || focusRow && !anyFocus && !progAt(list, g.focusTime)) {
          if (!list || !list.length) {
            var _b = el("div", "g-p empty" + (focusRow ? " focus" : ""));
            _b.style.left = "2px";
            _b.style.width = TL_W - 4 + "px";
            _b.appendChild(el("div", "t ellipsis", list ? c.name : epg.state === "loading" || epg.state === "ready" ? "\u2026" : c.name));
            progs.appendChild(_b);
          }
        }
        row.appendChild(progs);
        rowsEl.appendChild(row);
      }
      if (now >= g.winStart && now < winEnd) {
        var line = el("div", "g-nowline");
        line.style.left = 400 + Math.round((now - g.winStart) * PPM) + "px";
        rowsEl.appendChild(line);
      }
      if (!g.list.length) {
        emptyEl.style.display = "block";
        emptyEl.textContent = app.groupKey === "fav" ? t("No favorites yet. Select a channel and press the red button.") : app.groupKey === "recent" ? t("You have not watched any channels yet.") : t("This group is empty.");
      } else {
        emptyEl.style.display = "none";
      }
    }
    function render() {
      renderClock();
      renderInfo();
      renderTimebar();
      renderRows();
      if (g.groupsPanel) g.groupsPanel.list.render();
    }
    g.render = render;
    function openGroups() {
      if (g.groupsPanel) return;
      var panel = el("div", "panel");
      panel.style.width = "560px";
      panel.appendChild(el("h2", "", t("Groups")));
      var special = specialGroups();
      special[special.length - 1].sep = true;
      var items = special.concat(visibleGroups().map(function (x) {
        return {
          key: x.key,
          name: x.name,
          count: x.channels.length
        };
      }));
      var list = new VList({
        itemHeight: 68,
        height: 1080 - 130,
        top: 120,
        width: 560,
        render: function render(it, i, f) {
          var n = el("div", "gitem" + (f ? " focus" : "") + (it.key === app.groupKey ? " active" : "") + (it.sep ? " sep" : ""));
          n.appendChild(el("span", "n ellipsis", it.name));
          n.appendChild(el("span", "c", String(it.key === "fav" || it.key === "recent" ? channelsIn(it.key).length : it.count)));
          return n;
        }
      });
      panel.appendChild(list.el);
      var idx = 0;
      for (var i = 0; i < items.length; i++) if (items[i].key === app.groupKey) idx = i;
      list.setItems(items, idx);
      root.appendChild(panel);
      g.groupsPanel = {
        el: panel,
        list
      };
    }
    function closeGroups() {
      if (!g.groupsPanel) return;
      root.removeChild(g.groupsPanel.el);
      g.groupsPanel = null;
    }
    function groupsKey(k) {
      var list = g.groupsPanel.list;
      if (k === "up") list.move(-1);else if (k === "down") list.move(1);else if (k === "chup") list.move(-ROWS);else if (k === "chdown") list.move(ROWS);else if (k === "ok") {
        var it = list.current();
        closeGroups();
        setGroup(it.key);
        syncList();
        resetTime();
        render();
      } else if (k === "longok" || k === "red") {
        var _it = list.current();
        if (_it.key === "recent") {
          menuDialog(t("Recently watched"), [{
            label: t("Clear the list"),
            danger: true,
            action: function action() {
              clearRecent();
              closeGroups();
              syncList();
              openGroups();
              render();
            }
          }]);
        } else if (_it.key.indexOf("g:") === 0) {
          var orig = _it.key.slice(2);
          closeGroups();
          groupMenu(orig, function () {
            openGroupEditor(orig, true);
          });
        }
      } else if (k === "back" || k === "right" || k === "yellow") {
        closeGroups();
        render();
      }
      return true;
    }
    function channelMenu(c) {
      if (!c) return;
      var gname = displayGroup(c.group);
      menuDialog(c.name, [{
        label: t("Play in full screen"),
        action: function action() {
          playChannel(c);
          app.nav.openFullscreen();
        }
      }, {
        label: isFav(c) ? t("Remove from favorites") : t("Add to favorites"),
        action: function action() {
          toggleFav(c);
        }
      }, {
        label: t("Remove from group \u201C{group}\u201D", {
          group: gname
        }),
        danger: true,
        action: function action() {
          setChannelHidden(c, true);
          syncList();
          render();
          toast(t("The channel was removed. Put it back under Settings \u2192 Edit groups."), 5e3);
        }
      }, app.groupKey !== "g:" + c.group && {
        label: t("Go to group \u201C{group}\u201D", {
          group: gname
        }),
        action: function action() {
          setGroup("g:" + c.group);
          syncList(c.uid);
          render();
        }
      }, {
        label: t("Edit group \u201C{group}\u201D\u2026", {
          group: gname
        }),
        action: function action() {
          groupMenu(c.group, function () {
            openGroupEditor(c.group, true);
          });
        }
      }].filter(Boolean));
    }
    function moveRow(d) {
      if (!g.list.length) return;
      var n = g.list.length;
      if (Math.abs(d) === 1) g.row = (g.row + d + n) % n;else g.row = clamp(g.row + d, 0, n - 1);
      ensureRowVisible();
      render();
    }
    function moveTime(d) {
      var c = focusedChannel();
      if (!c) return false;
      var list = programmes(c);
      var now = Date.now();
      var cur = progAt(list, g.focusTime);
      if (d < 0) {
        if (!list || !list.length || !cur || cur[0] <= now) {
          if (g.focusTime > now + 6e4 && list && list.length) {
            resetTime();
            render();
            return true;
          }
          openGroups();
          return true;
        }
        var prev = null;
        for (var i = 0; i < list.length; i++) if (list[i][1] <= cur[0]) prev = list[i];
        if (!prev) return true;
        g.focusTime = Math.max(prev[0], now);
      } else {
        if (!list || !list.length) return true;
        var next = null;
        var ref = cur ? cur[1] : g.focusTime;
        for (var _i10 = 0; _i10 < list.length; _i10++) if (list[_i10][0] >= ref) {
          next = list[_i10];
          break;
        }
        if (!next) return true;
        g.focusTime = next[0] + 1;
      }
      ensureTimeVisible();
      render();
      return true;
    }
    function numberKey(d) {
      g.numBuf = (g.numBuf + d).slice(-4);
      clearTimeout(g.numTimer);
      epgState.textContent = t("Channel: {n}", {
        n: g.numBuf
      });
      g.numTimer = setTimeout(function () {
        var num = parseInt(g.numBuf, 10);
        g.numBuf = "";
        var found = -1;
        for (var i = 0; i < g.list.length; i++) if (g.list[i].num === num) {
          found = i;
          break;
        }
        if (found < 0) {
          var c = findByNumber(num);
          if (c) {
            setGroup("all");
            syncList(c.uid);
          }
        } else {
          g.row = found;
          ensureRowVisible();
        }
        render();
      }, 1300);
    }
    g.onKey = function (k, e) {
      if (g.groupsPanel) return groupsKey(k);
      var c = focusedChannel();
      switch (k) {
        case "up":
          moveRow(-1);
          break;
        case "down":
          moveRow(1);
          break;
        case "chup":
          moveRow(-ROWS);
          break;
        case "chdown":
          moveRow(ROWS);
          break;
        case "left":
          moveTime(-1);
          break;
        case "right":
          moveTime(1);
          break;
        case "ok":
          if (!c) {
            openGroups();
            break;
          }
          if (app.playing && app.playing.uid === c.uid && app.player.state !== "error") app.nav.openFullscreen();else playChannel(c);
          break;
        case "longok":
          channelMenu(c);
          break;
        case "red":
          if (c) toggleFav(c);
          break;
        case "green":
          app.nav.openSearch();
          break;
        case "yellow":
          openGroups();
          break;
        case "blue":
          app.nav.openSettings();
          break;
        case "digit":
          numberKey(String(e.keyCode >= 96 ? e.keyCode - 96 : e.keyCode - 48));
          break;
        case "playpause":
        case "play":
        case "pause":
          app.player.togglePause();
          break;
        case "stop":
          app.nav.stop();
          break;
        case "back":
          if (Math.abs(g.focusTime - Date.now()) > 6e4) {
            resetTime();
            render();
          } else app.nav.exit();
          break;
        default:
          return false;
      }
      return true;
    };
    g.onShow = function () {
      app.nav.setVideoMode("preview");
      syncList();
      resetTime();
      render();
    };
    g.onUncover = function () {
      app.nav.setVideoMode("preview");
      syncList(focusedChannel() && focusedChannel().uid);
      render();
    };
    g.onCover = function () {};
    var pending = false;
    function soon() {
      if (pending) return;
      pending = true;
      setTimeout(function () {
        pending = false;
        if (has(g)) render();
      }, 60);
    }
    onEpgUpdate(soon);
    onChange(function (what) {
      if (!has(g)) return;
      if (what === "model" || what === "group") syncList(focusedChannel() && focusedChannel().uid);
      soon();
    });
    setInterval(function () {
      if (!has(g)) return;
      var now = Date.now();
      if (g.focusTime < now) g.focusTime = now;
      if (g.winStart < floorHalf(now) - HALF) g.winStart = floorHalf(now);
      if (top() === g) render();else renderClock();
    }, 3e4);
    return g;
  }
  function createFullscreen() {
    var root = el("div", "full");
    var banner = el("div", "banner");
    var numEl = el("div", "numentry");
    var pauseEl = el("div", "pausebadge", "\u275A\u275A  " + t("Paused"));
    root.appendChild(banner);
    root.appendChild(numEl);
    root.appendChild(pauseEl);
    var f = {
      el: root,
      bannerTimer: null,
      bannerLong: false,
      chlist: null,
      numBuf: "",
      numTimer: null
    };
    function renderBanner() {
      clear(banner);
      var c = app.playing;
      if (!c) return;
      var row = el("div", "b-row");
      row.appendChild(logoImg(c.logo, "b-logo"));
      var main = el("div", "b-main");
      var chLine = el("div", "b-ch ellipsis");
      chLine.appendChild(el("span", "num", String(c.num)));
      chLine.appendChild(document.createTextNode(c.name + (isFav(c) ? "  \u2605" : "")));
      main.appendChild(chLine);
      var nn = nowNext(c);
      var now = Date.now();
      if (nn.now) {
        var p = nn.now;
        main.appendChild(el("div", "b-title ellipsis", p[2]));
        main.appendChild(el("div", "b-time", hhmm(p[0]) + " \u2013 " + hhmm(p[1]) + "   \xB7   " + t("{n} min left", {
          n: Math.max(0, Math.round((p[1] - now) / 6e4))
        })));
        var bar = el("div", "b-prog");
        var fill = el("div");
        fill.style.width = Math.round(100 * (now - p[0]) / (p[1] - p[0])) + "%";
        bar.appendChild(fill);
        main.appendChild(bar);
        if (f.bannerLong && p[3]) main.appendChild(el("div", "b-desc", p[3]));
      } else {
        main.appendChild(el("div", "b-title ellipsis", nn.loaded ? t("No programme information") : displayGroup(c.group)));
      }
      if (nn.next) main.appendChild(el("div", "b-next ellipsis", t("Next") + "  " + hhmm(nn.next[0]) + "   " + nn.next[2]));
      row.appendChild(main);
      row.appendChild(el("div", "b-clock", hhmm(now)));
      banner.appendChild(row);
    }
    function showBanner(long) {
      f.bannerLong = !!long;
      renderBanner();
      banner.className = "banner show";
      clearTimeout(f.bannerTimer);
      f.bannerTimer = setTimeout(hideBanner, long ? 1e4 : 5e3);
    }
    function hideBanner() {
      clearTimeout(f.bannerTimer);
      banner.className = "banner";
    }
    function groupKeys() {
      var keys = specialGroups().map(function (s) {
        return s.key;
      }).concat(visibleGroups().map(function (x) {
        return x.key;
      }));
      return keys.filter(function (k) {
        return k === app.groupKey || channelsIn(k).length > 0;
      });
    }
    function openList() {
      hideBanner();
      if (f.chlist) return;
      var panel = el("div", "panel chlist");
      var hdr = el("div", "hdr ellipsis");
      panel.appendChild(hdr);
      var list = new VList({
        itemHeight: 88,
        height: 1080 - 130,
        top: 120,
        width: 780,
        render: function render(c, i, focused) {
          var n = el("div", "citem" + (focused ? " focus" : "") + (app.playing && app.playing.uid === c.uid ? " playing" : ""));
          if (settings.showNumbers) n.appendChild(el("span", "num", String(c.num)));
          n.appendChild(logoImg(c.logo));
          var txt = el("div", "txt");
          txt.appendChild(el("div", "n ellipsis", c.name + (isFav(c) ? "  \u2605" : "")));
          var nn = nowNext(c);
          if (nn.now) {
            txt.appendChild(el("div", "p ellipsis", hhmm(nn.now[0]) + "  " + nn.now[2]));
            var bar = el("div", "bar");
            var fill = el("div");
            fill.style.width = Math.round(100 * (Date.now() - nn.now[0]) / (nn.now[1] - nn.now[0])) + "%";
            bar.appendChild(fill);
            txt.appendChild(bar);
          }
          n.appendChild(txt);
          return n;
        }
      });
      panel.appendChild(list.el);
      root.appendChild(panel);
      f.chlist = {
        el: panel,
        list,
        hdr,
        key: app.groupKey
      };
      fillList(app.groupKey);
    }
    function fillList(key) {
      var L = f.chlist;
      L.key = key;
      var chs = channelsIn(key);
      var idx = 0;
      if (app.playing) {
        for (var i = 0; i < chs.length; i++) if (chs[i].uid === app.playing.uid) {
          idx = i;
          break;
        }
      }
      L.hdr.innerHTML = "";
      L.hdr.appendChild(document.createTextNode(groupName(key) + "  "));
      L.hdr.appendChild(el("span", "", "\u25C0 \u25B6 " + t("switch group")));
      L.list.setItems(chs, idx);
    }
    function closeList() {
      if (!f.chlist) return;
      root.removeChild(f.chlist.el);
      f.chlist = null;
    }
    function listKey(k) {
      var L = f.chlist;
      if (k === "up") L.list.move(-1);else if (k === "down") L.list.move(1);else if (k === "chup") L.list.move(-10);else if (k === "chdown") L.list.move(10);else if (k === "left" || k === "right") {
        var keys = groupKeys();
        var i = keys.indexOf(L.key);
        i = (i + (k === "left" ? -1 : 1) + keys.length) % keys.length;
        fillList(keys[i]);
      } else if (k === "ok") {
        var c = L.list.current();
        if (c) {
          if (L.key !== app.groupKey) app.groupKey = L.key;
          playChannel(c);
          closeList();
          showBanner();
        }
      } else if (k === "red") {
        var _c = L.list.current();
        if (_c) {
          toggleFav(_c);
          L.list.render();
        }
      } else if (k === "back") {
        closeList();
      }
      return true;
    }
    function numberKey(d) {
      f.numBuf = (f.numBuf + d).slice(-4);
      numEl.textContent = f.numBuf;
      numEl.className = "numentry show";
      clearTimeout(f.numTimer);
      f.numTimer = setTimeout(function () {
        var c = findByNumber(parseInt(f.numBuf, 10));
        f.numBuf = "";
        numEl.className = "numentry";
        if (c) {
          if (channelsIn(app.groupKey).indexOf(c) < 0) app.groupKey = "all";
          playChannel(c);
          showBanner();
        }
      }, 1500);
    }
    f.onKey = function (k, e) {
      if (f.chlist) return listKey(k);
      switch (k) {
        case "up":
        case "chup":
          zap(1);
          showBanner();
          break;
        case "down":
        case "chdown":
          zap(-1);
          showBanner();
          break;
        case "ok":
          if (app.player.state === "error") {
            app.player.retry();
            showBanner();
          } else openList();
          break;
        case "left":
          openList();
          break;
        case "right":
        case "info":
          if (banner.className.indexOf("show") >= 0 && !f.bannerLong) showBanner(true);else if (banner.className.indexOf("show") >= 0) hideBanner();else showBanner(false);
          break;
        case "longok":
          openList();
          break;
        case "red":
          if (app.playing) {
            toggleFav(app.playing);
            showBanner();
          }
          break;
        case "green":
          app.nav.openSearch();
          break;
        case "yellow":
          openList();
          break;
        case "blue":
          app.nav.openSettings();
          break;
        case "prech":
          if (app.prevPlaying) {
            playChannel(app.prevPlaying);
            showBanner();
          }
          break;
        case "digit":
          numberKey(String(e.keyCode >= 96 ? e.keyCode - 96 : e.keyCode - 48));
          break;
        case "playpause":
        case "play":
        case "pause":
          app.player.togglePause();
          pauseEl.className = "pausebadge" + (app.player.video.paused ? " show" : "");
          break;
        case "stop":
          app.nav.stop();
          pop(f);
          break;
        case "back":
          if (banner.className.indexOf("show") >= 0) hideBanner();else pop(f);
          break;
        default:
          return false;
      }
      return true;
    };
    f.onShow = function () {
      app.nav.setVideoMode("full");
      pauseEl.className = "pausebadge";
      showBanner();
    };
    f.onUncover = function () {
      app.nav.setVideoMode("full");
    };
    f.onHide = function () {
      closeList();
      hideBanner();
    };
    onEpgUpdate(function () {
      if (!has(f)) return;
      if (banner.className.indexOf("show") >= 0) renderBanner();
      if (f.chlist) f.chlist.list.render();
    });
    onChange(function (what) {
      if (!has(f) || top() !== f) return;
      if (what === "fav" && f.chlist) f.chlist.list.render();
    });
    app.player.on(function (state) {
      if (has(f) && top() === f && state === "error") showBanner();
    });
    return f;
  }
  var guide = null;
  var full = null;
  var welcome = null;
  function fit() {
    var stage = $("#stage");
    var s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    var x = (window.innerWidth - 1920 * s) / 2;
    var y = (window.innerHeight - 1080 * s) / 2;
    var t2 = "translate(" + x + "px," + y + "px) scale(" + s + ")";
    stage.style.webkitTransform = t2;
    stage.style.transform = t2;
  }
  function setVideoMode(mode) {
    $("#stage").className = "vmode-" + mode;
  }
  function updateVStatus(state, msg) {
    var vs = $("#vstatus");
    vs.className = state === "loading" ? "loading" : state === "error" ? "error" : "";
    $(".msg", vs).textContent = msg || "";
  }
  function loadingScreen(text) {
    var root = el("div", "loading-screen");
    root.appendChild(el("div", "spinner"));
    root.appendChild(el("div", "t", text));
    return {
      el: root,
      onKey: function onKey(k) {
        if (k === "back") app.nav.exit();
        return true;
      },
      onShow: function onShow() {
        setVideoMode("hidden");
      }
    };
  }
  function reload(_x13) {
    return _reload.apply(this, arguments);
  }
  function _reload() {
    _reload = _asyncToGenerator(_regenerator().m(function _callee0(force) {
      var ld, ok, last;
      return _regenerator().w(function (_context0) {
        while (1) switch (_context0.n) {
          case 0:
            resetStack();
            stopPlayback();
            guide = null;
            ld = push(loadingScreen(force ? t("Updating playlist\u2026") : t("Loading playlist\u2026")));
            _context0.n = 1;
            return loadActive(force);
          case 1:
            ok = _context0.v;
            pop(ld);
            if (ok) {
              _context0.n = 2;
              break;
            }
            welcome = welcomeScreen();
            push(welcome);
            return _context0.a(2);
          case 2:
            welcome = null;
            guide = createGuide();
            push(guide);
            last = lastChannel() || app.model.channels[0] || null;
            if (last && settings.autoplay !== "off") {
              playChannel(last);
              if (settings.autoplay === "fullscreen") openFullscreen();
            }
          case 3:
            return _context0.a(2);
        }
      }, _callee0);
    }));
    return _reload.apply(this, arguments);
  }
  function openFullscreen() {
    if (!full) full = createFullscreen();
    if (has(full)) {
      popTo(full);
      return;
    }
    if (guide) popTo(guide);
    push(full);
  }
  function exit() {
    dialog(t("Exit Luma IPTV?"), "", [t("Exit"), t("Cancel")]).then(function (i) {
      if (i !== 0) return;
      stopPlayback();
      try {
        window.tizen.application.getCurrentApplication().exit();
        return;
      } catch (e) {}
      if (window.history.length > 1) window.history.back();else toast(t("Press EXIT or HOME on the remote"));
    });
  }
  app.nav = {
    setVideoMode,
    openFullscreen,
    openSettings,
    openSearch,
    reload,
    exit,
    stop: function stop() {
      stopPlayback();
    }
  };
  var okDown = false;
  var okTimer = null;
  var okLong = false;
  function onKeyDown(e) {
    var name = keyName(e);
    var active = document.activeElement;
    if (active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA")) {
      return;
    }
    if (!name) return;
    e.preventDefault();
    if (name === "ok") {
      if (okDown) return;
      okDown = true;
      okLong = false;
      clearTimeout(okTimer);
      okTimer = setTimeout(function () {
        okLong = true;
        dispatchKey("longok", e);
      }, 650);
      return;
    }
    dispatchKey(name, e);
  }
  function onKeyUp(e) {
    if (keyName(e) !== "ok") return;
    var active = document.activeElement;
    if (active && active.tagName === "INPUT") {
      okDown = false;
      clearTimeout(okTimer);
      return;
    }
    e.preventDefault();
    clearTimeout(okTimer);
    if (okDown && !okLong) dispatchKey("ok", e);
    okDown = false;
  }
  var inboxBusy = false;
  function pollInbox() {
    if (!net.service || inboxBusy) return;
    inboxBusy = true;
    serviceJson("/inbox?since=" + (settings.inboxSeen || 0)).then(function (r) {
      inboxBusy = false;
      var items = r && r.items || [];
      if (!items.length) return;
      var last = null;
      items.forEach(function (it) {
        settings.inboxSeen = Math.max(settings.inboxSeen || 0, it.id);
        last = addPlaylist(it, true);
      });
      save();
      toast(t("Playlist received from your phone: {name}", {
        name: last.name
      }), 4e3);
      reload(true);
    }, function () {
      inboxBusy = false;
    });
  }
  function watchService() {
    setInterval(function () {
      if (net.service) return;
      detectService(0).then(function (ok) {
        if (!ok) return;
        if (welcome && has(welcome)) welcome.refresh();
        if (app.model && (epg.state === "error" || epg.state === "idle")) loadEpg(app.model, false);
      });
    }, 5e3);
  }
  function boot() {
    return _boot.apply(this, arguments);
  }
  function _boot() {
    _boot = _asyncToGenerator(_regenerator().m(function _callee1() {
      var ld;
      return _regenerator().w(function (_context1) {
        while (1) switch (_context1.n) {
          case 0:
            setLang(settings.lang || "en");
            fit();
            window.addEventListener("resize", fit);
            document.addEventListener("keydown", onKeyDown, true);
            document.addEventListener("keyup", onKeyUp, true);
            app.player = new Player($("#video"));
            app.player.on(updateVStatus);
            net.ua = settings.ua || "";
            ld = push(loadingScreen(t("Starting\u2026")));
            _context1.n = 1;
            return detectService(settings.playlists.length ? 6e3 : 4e3);
          case 1:
            pop(ld);
            watchService();
            setInterval(pollInbox, 3e3);
            if (settings.playlists.length) {
              _context1.n = 2;
              break;
            }
            welcome = welcomeScreen();
            push(welcome);
            return _context1.a(2);
          case 2:
            reload(false);
          case 3:
            return _context1.a(2);
        }
      }, _callee1);
    }));
    return _boot.apply(this, arguments);
  }
  onChange(function () {});
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);else boot();
})();