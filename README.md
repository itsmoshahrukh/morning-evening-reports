# Sales Report Studio

Live sales reports, forecasting and Excel / PDF exports from Transact Cloud POS exports.
Open it at **https://itsmoshahrukh.github.io/morning-evening-reports/** and install it as an app from the browser.

**Live report** – drop any number of exports at once, as Excel or PDF: Item Sales Detail, Item Sales Summary and
Item Sales Summary with Cost (any shift, day or week, any location – Blue Wall, Harvest, cafes, Mullins), plus your own
cost list (.xlsx, .xls or .csv). PDFs are read character by character and reconciled like Excel exports; any export can be
downloaded as a clean Excel table. Revenue centers come from the register names and get their own filter and grouping.
Filter by day/shift, location and venue; switch between sales, units, average price, add-ons, cost, profit and margin;
search any item and open its deep dive (trend, locations, add-ons ordered with it). Download Excel or a PDF summary.

**The story** – every view opens with a short written summary, headline insights and a *Worth a look* list
(locations that dropped or jumped, items that stopped or started selling, behind-target warnings). The PDF summary
and the Excel export carry the same story with charts. Pick *Compare* to set two periods side by side
(this week vs last, this month vs last month); uneven periods are compared per trading day.

**Pattern search** – `bar` finds every item with "bar" anywhere in its name, with its sales, units, price, locations
and revenue centers. `bar coffee` needs both words, `bar | wrap` either, `-protein` excludes, `"iced latte"` is an
exact phrase, `*` and `?` are wildcards, and `loc:`, `cat:`, `rc:`, `item:` limit to one field. Results export to PDF
or Excel, and items can be starred to a watchlist. After building Excel reports, *Search these reports* finds items
across every report just built. Every Excel workbook also has an **Item Search** sheet: type a word in the yellow box
and every matching item is listed with its sales, units, average price and location.

**Merge reports** – open *Merge reports* in the sidebar, drop any number of exports (Week 1, Week 2…), tick the ones
you want and click *Merge into one Excel report* (or *PDF summary*). Every Excel and PDF the app makes carries its source data, so
merged or single reports can be dropped back in later, mixed with raw exports and other reports; an export that appears twice is counted once. Each export goes into the month that holds most of its days (Sep W1, Sep W2, Oct W1…);
weeks that cross a month are marked. Includes trends, location × period and item × period tables, and movers.

**Targets** – set a monthly budget per location or in total; the app spreads it over the Monday–Friday trading days
and shows pace in every view, PDF and report.

**Automation** (Chrome or Edge) – connect a folder where you save exports. While the app is open it checks the folder,
builds the daily reports and PDF summaries for new files, a weekly report after each Friday and a monthly report when a
new month starts, and saves them into `Reports/YYYY-MM/` inside that folder.

**Forecast** – every day you load is remembered in your browser. Once 10 trading days over 2 weeks are stored,
click *Generate forecast* for the next 5 or 10 trading days by location and shift, with a prep list for the next day.
The method is picked by testing each one on your own past days, and the typical error is shown.

**Excel reports** – the standard Blue Wall Morning/Evening, Harvest weekly and Sales & Margin workbooks.

**History** – see, remove or exclude stored days; save and import backups.

Every export is reconciled to the register totals, and anything that doesn't tie out is flagged.
Everything runs in your browser (Python via Pyodide). Sales files and history are never uploaded or stored in this repository.
