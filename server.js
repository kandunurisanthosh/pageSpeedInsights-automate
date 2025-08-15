import express from "express";
// const lighthouse = import("./lighthouse.js");
const psi = import('./pagespeedinsights.js');

const app = express();
app.use(express.json());


const PORT = 4001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  // console.log('reports-without-gtm-mobile');
  console.log('pagespeed-taj-pagespeed_results_taj_mobile_3')
});
