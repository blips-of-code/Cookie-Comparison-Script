// Utility Functions
import { make_piechart_website } from './Scripts/DataGraphing';
import { MakeWebsiteDownload } from './Scripts/DownloadXMLExports';
// Assets
import AuburnLogo from './Assets/AuburnLogo.svg';

// Styling
import './App.css';


// This script is the main HTML for the project.



// -- Rendering --

// Renders the main content of the app.
document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<section id="center">
  <div class="hero">
    <img src="${AuburnLogo}" class="base" width="170" height="179" alt="Auburn Logo">
  </div>

  <div>

    <h1>Auburn COMP5370</h1>
    <h2>Cookie Comparison Script</h2>
    <p>This project compares fetched third-party cookies and tracking cookies from different sources.</p>
    <p>The cookies used in this project have been pre-fetched (using Playwright browsers) and stored in the data folder of this project.</p>

    <br>

    <p>Click any of the four site buttons below to view the retrieved cookie data for each site.</p>
    <p>Note the 3 different runs for each site, each run comparing 3 different browsers: Chrome, Firefox, and Webkit.</p>

    <br>

    <p>The plots displayed are interactive and allow you to hover over the data points to see more information.</p>

    <br>

    <div id="plotlyGraph"></div>

    <button id="first_site_button" type="button">Google Charts</button>
    <button id="second_site_button" type="button">Wikipedia Charts</button>
    <button id="third_site_button" type="button">Mozilla Charts</button>
    <button id="fourth_site_button" type="button">CNN Charts</button>

    <div id=download_div>
    <button id="download_buttonG" type="button">Download Google Cookie XML</button>
    <button id="download_buttonW" type="button">Download Wikipedia Cookie XML</button>
    <button id="download_buttonM" type="button">Download Mozilla Cookie XML</button>
    <button id="download_buttonC" type="button">Download CNN Cookie XML</button>
    </div>

    <div id="pie1"></div>
    <div id="pie2"></div>
    <div id="pie3"></div>

  </div>
</section>
`



// -- Event Listeners --

// Retrieves references to various form elements.
const firstButton: HTMLFormElement = document.querySelector<HTMLFormElement>('#first_site_button')!;
const secondButton: HTMLFormElement = document.querySelector<HTMLFormElement>('#second_site_button')!;
const thirdButton: HTMLFormElement = document.querySelector<HTMLFormElement>('#third_site_button')!;
const fourthButton: HTMLFormElement = document.querySelector<HTMLFormElement>('#fourth_site_button')!;
const downloadButtonG: HTMLFormElement = document.querySelector<HTMLFormElement>('#download_buttonG')!;
const downloadButtonW: HTMLFormElement = document.querySelector<HTMLFormElement>('#download_buttonW')!;
const downloadButtonM: HTMLFormElement = document.querySelector<HTMLFormElement>('#download_buttonM')!;
const downloadButtonC: HTMLFormElement = document.querySelector<HTMLFormElement>('#download_buttonC')!;

// Adds an event listener to the first button.
firstButton.addEventListener('click', () => displaySiteCookieData("www.google.com"));

// Adds an event listener to the second button.
secondButton.addEventListener('click', () => displaySiteCookieData("www.wikipedia.org"));

// Adds an event listener to the third button.
thirdButton.addEventListener('click', () => displaySiteCookieData("www.mozilla.org"));

// Adds an event listener to the fourth button.
fourthButton.addEventListener('click', () => displaySiteCookieData("edition.cnn.com/2026/11/12/sport/what-to-know-for-nfl-week-10"));

downloadButtonG.addEventListener('click', () => MakeWebsiteDownload("www.google.com"));
downloadButtonW.addEventListener('click', () => MakeWebsiteDownload("www.wikipedia.org"));
downloadButtonM.addEventListener('click', () => MakeWebsiteDownload("www.mozilla.org"));
downloadButtonC.addEventListener('click', () => MakeWebsiteDownload("edition.cnn.com/2026/11/12/sport/what-to-know-for-nfl-week-10"));

// -- Helper Functions --

/**
   * Displays the cookie data for a given site URL.
   * @param _siteURL - The site URL to visit.
   */
const displaySiteCookieData = async (_siteURL: string): Promise<void> => {
    if(_siteURL == "www.google.com"){
      // make_piecharts_chrome(["pie1","pie2","pie3"]);
      make_piechart_website(["pie1","pie2","pie3"], "Google");
    }
    if(_siteURL == "www.wikipedia.org"){
      // make_piecharts_firefox(["pie1","pie2","pie3"]);
      make_piechart_website(["pie1","pie2","pie3"], "Wikipedia");
    }
    if(_siteURL == "www.mozilla.org"){
      // make_piecharts_webkit(["pie1","pie2","pie3"]);
      make_piechart_website(["pie1","pie2","pie3"], "Mozilla");
    }
    if(_siteURL == "edition.cnn.com/2026/11/12/sport/what-to-know-for-nfl-week-10"){
      // make_piecharts_webkit(["pie1","pie2","pie3"]);
      make_piechart_website(["pie1","pie2","pie3"], "CNN");
    }
}

const makeDownload = async (_siteURL: string): Promise<void> => {
    if(_siteURL == "www.google.com"){
      // make_piecharts_chrome(["pie1","pie2","pie3"]);
      
    }
    if(_siteURL == "www.wikipedia.com"){
      // make_piecharts_firefox(["pie1","pie2","pie3"]);
      make_piechart_website(["pie1","pie2","pie3"], "Wikipedia");
    }
    if(_siteURL == "www.mozilla.org"){
      // make_piecharts_webkit(["pie1","pie2","pie3"]);
      make_piechart_website(["pie1","pie2","pie3"], "Mozilla");
    }
    if(_siteURL == "edition.cnn.com/2026/11/12/sport/what-to-know-for-nfl-week-10"){
      // make_piecharts_webkit(["pie1","pie2","pie3"]);
      make_piechart_website(["pie1","pie2","pie3"], "CNN");
    }
}