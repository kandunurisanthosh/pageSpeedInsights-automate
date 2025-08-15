import axios from "axios";
import ExcelJS from "exceljs";

const API_KEY = "AIzaSyCLwUdMSRj10ThwVaMDOVagHr3uYmz5dkE";
const urls = [
  "https://www.gingerhotels.com/", // -3
  "https://www.gingerhotels.com/about-ginger",
  "https://www.gingerhotels.com/offers",
  "https://www.gingerhotels.com/destinations",
  "https://www.gingerhotels.com/eat",
  "https://www.gingerhotels.com/play",
  "https://www.gingerhotels.com/meet",
  "https://www.gingerhotels.com/neupass",
  "https://www.gingerhotels.com/business-connect",
  "https://www.gingerhotels.com/contact-us",
  "https://www.gingerhotels.com/qmin", // -4
  "https://www.gingerhotels.com/sitemap",
  "https://www.gingerhotels.com/terms-of-use",
  "https://www.gingerhotels.com/partner-with-us",
  "https://www.gingerhotels.com/blog",
];

const strategies = ["mobile"]; // 'desktop'
const runs = 5;

async function fetchPageSpeed(url, strategy) {
  const cacheBuster = `?cb=${Date.now()}-${Math.random()}`;
  const testUrl = url.includes("?")
    ? `${url}&cb=${Date.now()}`
    : `${url}${cacheBuster}`;

  const apiUrl = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(
    testUrl
  )}&strategy=${strategy}&key=${API_KEY}`;
  const { data } = await axios.get(apiUrl);

  return {
    url,
    strategy,
    performance: data.lighthouseResult.categories.performance.score * 100,
    FCP: data.lighthouseResult.audits["first-contentful-paint"].displayValue,
    LCP: data.lighthouseResult.audits["largest-contentful-paint"].displayValue,
    CLS: data.lighthouseResult.audits["cumulative-layout-shift"].displayValue,
    TBT: data.lighthouseResult.audits["total-blocking-time"].displayValue,
  };
}

async function runTests() {
  const results = [];

  for (let url of urls) {
    for (let strategy of strategies) {
      for (let i = 0; i < runs; i++) {
        console.log(`Testing ${url} (${strategy}) - Run ${i + 1}`);
        try {
          const res = await fetchPageSpeed(url, strategy);
          console.log("res", res);
          results.push(res);
        } catch (err) {
          console.error(`Failed for ${url} (${strategy}):`, err.message);
        }
      }
    }
  }

  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("PageSpeed Results");
  sheet.columns = [
    { header: "URL", key: "url", width: 40 },
    { header: "Strategy", key: "strategy", width: 10 },
    { header: "Performance", key: "performance", width: 12 },
    { header: "FCP", key: "FCP", width: 15 },
    { header: "LCP", key: "LCP", width: 15 },
    { header: "CLS", key: "CLS", width: 15 },
    { header: "TBT", key: "TBT", width: 15 },
  ];
  sheet.addRows(results);

  await workbook.xlsx.writeFile("pagespeed_results_taj_mobile_3.xlsx");
  console.log("Report saved as pagespeed_results_taj_mobile_3.xlsx");
}

runTests().catch(console.error);
