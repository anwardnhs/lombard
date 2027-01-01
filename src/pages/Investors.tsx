import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import {
  agmInfo,
  annualReports,
  dividendHistory,
  faqs,
  keyMetrics,
  latestEarnings,
  priceStats,
  sharePriceHistory,
  shareholding,
  shareholderServices,
  tickers,
} from "@/data/investors";
import {
  BroadStreetCtaLinks,
  BroadStreetFooter,
  BroadStreetHeader,
} from "@/components/BroadStreetShell";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import lagosImage from "@/assets/lagos-investors-unsplash.jpg";

const listingPrices = [
  {
    exchange: "Nigerian Exchange",
    symbol: tickers.ngx.symbol,
    price: `₦${tickers.ngx.price.toFixed(2)}`,
    change: `+${tickers.ngx.changePercent.toFixed(2)}%`,
  },
  {
    exchange: "London Stock Exchange",
    symbol: tickers.lse.symbol,
    price: `£${tickers.lse.price.toFixed(2)}`,
    change: `+${tickers.lse.changePercent.toFixed(2)}%`,
  },
];

export default function Investors() {
  const [pricePeriod, setPricePeriod] = useState<"1Y" | "5Y">("1Y");
  const investorContact = shareholderServices.contacts[0];
  const priceData =
    pricePeriod === "1Y"
      ? sharePriceHistory.oneYear
      : sharePriceHistory.fiveYear;
  const maxPrice = Math.max(...priceData.map((item) => item.price));
  const minPrice = Math.min(...priceData.map((item) => item.price));

  return (
    <div className="bs-site">
      <BroadStreetHeader active="investors" />
      <main id="page-content" tabIndex={-1}>
        <section className="bs-hero bs-page-hero" aria-labelledby="bs-investors-title">
          <div className="bs-container">
            <nav className="bs-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Investor relations</span>
            </nav>

            <div className="bs-inv-hero-grid">
              <div className="bs-hero-copy">
                <h1 id="bs-investors-title">
                  Investor relations.
                </h1>
                <p>
                  Financial results, market information and shareholder
                  services for Broad Street Financial Group Plc.
                </p>
              </div>
              <div className="bs-inv-listings" aria-label="Latest share prices">
                {listingPrices.map((listing) => (
                  <div key={listing.symbol}>
                    <span>{listing.exchange}</span>
                    <strong>{listing.price}</strong>
                    <small>{listing.symbol} · {listing.change}</small>
                  </div>
                ))}
              </div>
            </div>

            <figure className="bs-hero-band">
              <img
                src={lagosImage}
                alt="Aerial view of Victoria Island towers and the Lagos skyline"
                width={1600}
                height={520}
                loading="eager"
              />
            </figure>
          </div>
        </section>

        <nav className="bs-inv-index" aria-label="Investor sections">
          <div className="bs-container">
            {[
              ["Results", "#results"],
              ["Reports", "#reports"],
              ["Share information", "#shares"],
              ["Dividends", "#dividends"],
              ["Shareholder services", "#services"],
            ].map(([label, href]) => (
              <a key={href} href={href}>{label}</a>
            ))}
          </div>
        </nav>

        <section className="bs-section" id="results" aria-labelledby="bs-results-title">
          <div className="bs-container">
            <div className="bs-section-head">
              <div>
                <p className="bs-section-label">Financial results</p>
                <h2 id="bs-results-title" className="bs-section-title">
                  {latestEarnings.quarter} at a glance.
                </h2>
              </div>
              <div className="bs-inv-actions">
                <a href={latestEarnings.deckUrl}>
                  Request presentation <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <a href={latestEarnings.transcriptUrl}>
                  Request transcript <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="bs-inv-metrics">
              {keyMetrics.map((metric) => (
                <Card key={metric.label} className="bs-inv-metric-card">
                  <CardContent>
                    <span>{metric.label}</span>
                    <strong>{metric.value}</strong>
                    {metric.subValue && <small>{metric.subValue}</small>}
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="bs-inv-earnings">
              <div>
                <p className="bs-section-label">Quarterly earnings</p>
                <h3>Results summary</h3>
              </div>
              <Table>
                <TableCaption>
                  Reported 28 January 2026
                </TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>Measure</TableHead>
                    <TableHead className="text-right">{latestEarnings.quarter}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>Revenue</TableCell>
                    <TableCell className="text-right">{latestEarnings.revenue}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Net income</TableCell>
                    <TableCell className="text-right">{latestEarnings.netIncome}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Return on equity</TableCell>
                    <TableCell className="text-right">{latestEarnings.roe}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Non-performing loan ratio</TableCell>
                    <TableCell className="text-right">{latestEarnings.npl}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </div>
        </section>

        <section className="bs-section bs-section-tight bs-inv-reports" id="reports" aria-labelledby="bs-reports-title">
          <div className="bs-container bs-inv-reports-grid">
            <div>
              <p className="bs-section-label">Reporting archive</p>
              <h2 id="bs-reports-title" className="bs-section-title">
                Annual reports.
              </h2>
              <p className="bs-lede">
                Annual reports and accounts are available by request.
              </p>
            </div>
            <div className="bs-inv-report-list">
              {annualReports.map((report) => (
                <a key={report.year} href={report.pdfUrl}>
                  <span>{report.year}</span>
                  <strong>{report.title}</strong>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="bs-section" id="shares" aria-labelledby="bs-shares-title">
          <div className="bs-container">
            <div className="bs-section-head">
              <div>
                <p className="bs-section-label">Share information</p>
                <h2 id="bs-shares-title" className="bs-section-title">
                  Market performance.
                </h2>
              </div>
              <Tabs
                value={pricePeriod}
                onValueChange={(value) => setPricePeriod(value as "1Y" | "5Y")}
                className="bs-inv-period-tabs"
              >
                <TabsList>
                  <TabsTrigger value="1Y">1 year</TabsTrigger>
                  <TabsTrigger value="5Y">5 years</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <div className="bs-inv-share-grid">
              <Card className="bs-inv-chart-card">
                <CardContent>
                  <Tabs value={pricePeriod}>
                    <TabsContent value="1Y" className="bs-inv-chart">
                      {priceData.map((item) => (
                        <div key={item.date}>
                          <span
                            style={{
                              height: `${((item.price - minPrice) / (maxPrice - minPrice || 1)) * 75 + 25}%`,
                            }}
                          />
                          <small>{item.date.replace("2026-", "").replace("2025-", "")}</small>
                        </div>
                      ))}
                    </TabsContent>
                    <TabsContent value="5Y" className="bs-inv-chart">
                      {priceData.map((item) => (
                        <div key={item.date}>
                          <span
                            style={{
                              height: `${((item.price - minPrice) / (maxPrice - minPrice || 1)) * 75 + 25}%`,
                            }}
                          />
                          <small>{item.date}</small>
                        </div>
                      ))}
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>

              <div className="bs-inv-price-stats">
                {[
                  ["52-week high", `₦${priceStats.high52Week.toFixed(2)}`],
                  ["52-week low", `₦${priceStats.low52Week.toFixed(2)}`],
                  ["Average volume", priceStats.avgVolume],
                  ["Dividend yield", priceStats.dividendYield],
                ].map(([label, value]) => (
                  <div key={label}>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="bs-inv-shareholding">
              <div>
                <p className="bs-section-label">Shareholding</p>
                <h3>Ownership structure</h3>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Holder</TableHead>
                    <TableHead className="text-right">Interest</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {shareholding.map((holder) => (
                    <TableRow key={holder.label}>
                      <TableCell>{holder.label}</TableCell>
                      <TableCell className="text-right">{holder.value}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </section>

        <section className="bs-section bs-section-tight" id="dividends" aria-labelledby="bs-dividends-title">
          <div className="bs-container bs-inv-dividend-grid">
            <div>
              <p className="bs-section-label">Distributions</p>
              <h2 id="bs-dividends-title" className="bs-section-title">
                Dividends and AGM.
              </h2>
              <dl className="bs-inv-agm">
                <div>
                  <dt>Annual general meeting</dt>
                  <dd>15 April 2026 · {agmInfo.time}</dd>
                </div>
                <div>
                  <dt>Venue</dt>
                  <dd>{agmInfo.venue}</dd>
                </div>
              </dl>
              <div className="bs-inv-actions">
                <a href={agmInfo.agendaUrl}>Request agenda <ArrowUpRight size={15} aria-hidden="true" /></a>
                <a href={agmInfo.proxyUrl}>Request proxy form <ArrowUpRight size={15} aria-hidden="true" /></a>
              </div>
            </div>

            <Table>
              <TableCaption>Naira per ordinary share</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>Year</TableHead>
                  <TableHead className="text-right">Interim</TableHead>
                  <TableHead className="text-right">Final</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {dividendHistory.map((item) => (
                  <TableRow key={item.year}>
                    <TableCell>{item.year}</TableCell>
                    <TableCell className="text-right">₦{item.interim.toFixed(2)}</TableCell>
                    <TableCell className="text-right">₦{item.final.toFixed(2)}</TableCell>
                    <TableCell className="text-right">₦{item.total.toFixed(2)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </section>

        <section className="bs-section bs-faq-section" id="services" aria-labelledby="bs-inv-faq-title">
          <div className="bs-container bs-inv-services-grid">
            <div>
              <p className="bs-section-label">Shareholder services</p>
              <h2 id="bs-inv-faq-title" className="bs-section-title">
                Questions and contacts.
              </h2>
              <a className="bs-text-link" href={`mailto:${investorContact.email}`}>
                {investorContact.email} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>

            <Accordion type="single" collapsible className="bs-inv-accordion">
              {faqs.map((faq, index) => (
                <AccordionItem key={faq.question} value={`question-${index}`}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="bs-investor-cta" aria-labelledby="bs-inv-contact-title">
          <div className="bs-container bs-investor-cta-inner">
            <div>
              <p className="bs-section-label bs-section-label-light">Investor contact</p>
              <h2 id="bs-inv-contact-title" className="bs-section-title">
                Speak with investor relations.
              </h2>
              <p className="bs-lede bs-lede-light">
                {investorContact.name} · {investorContact.phone}
              </p>
            </div>
            <div className="bs-investor-cta-actions">
              <a className="bs-investor-cta-primary" href={`mailto:${investorContact.email}`}>
                Email investor relations <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="bs-container">
            <BroadStreetCtaLinks
              links={[
                ["Our businesses", "/businesses"],
                ["Leadership and governance", "/governance"],
                ["Newsroom", "/newsroom"],
                ["Careers", "/careers"],
              ]}
            />
          </div>
        </section>
      </main>
      <BroadStreetFooter />
    </div>
  );
}
