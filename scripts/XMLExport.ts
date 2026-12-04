// This source code serves a purpose of building the XML skeleton and then exporting the file itself.
// This will be implemented for each webpage tab as a simple little button.
// Author: Kumi Weilbacher

// Supplementary references and comments are provided to gain a better understanding of 
// Typescript syntax and structure, what XMLs are and how they apply,
// And how they are altogether implemented in this project.
 
// For instance, this useful website https://terrific.tools/code/xml-to-typescript
// shows XML and TypeScript conversions, illustrating their relationship and how it connects to our project.

// Bringing the WebsiteResult interface from the Types.ts file defined as a type
// Syntax Source: https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-8.html
import type { WebsiteResult } from "./Types";

// Function used to store collected data from a website to return XML text through an XML document
export function makeXMLCookie(result: WebsiteResult): string {
    const xml = document.implementation.createDocument("", "", null);

    // Creates the XML root element as <website>,
    // the starting point of a typical XML structure as per https://www.w3schools.com/xml/xml_tree.asp 

    // Where WebsiteResult interface stores the "website" field as a string
    const root = xml.createElement("website");
    // Root element added to XML document
    // Syntax Source: https://www.w3schools.com/xml/met_element_appendchild.asp 
    xml.appendChild(root);

    // Root element has an attribute set to our chosen website URL
    // Syntax source: https://www.w3schools.com/xml/met_element_setattribute.asp
    // Basically WHAT WEBSITE are we looking for
    root.setAttribute("url", result.website);

    // Another attribute added to root to collect data from WebsiteResult
    // Basically WHEN were cookies collected
    root.setAttribute("collectedAt", result.collectedAt);

    // Creates another XML element <cookies> to store cookies from WebsiteResult
    const cookiesEl = xml.createElement("cookies");
    // Adds <cookies> within root <website> in the XML doc
    root.appendChild(cookiesEl);

    // Given that the cookies field from WebsiteResult contains 
    // CookieInfo[] as an array, a loop is used to go through each cookie
    for (const cookie of result.cookies) {
        // Creates the <cookie> element through each iteration
        const cookieEl = xml.createElement("cookie");
        
        // ***This is where data elements are nested within the <cookie> element of CookieInfo.***
        
        // Starting with the name field
        const nameEl = xml.createElement("name");
        // Syntax Source: https://www.w3schools.com/xml/prop_element_textcontent.asp
        nameEl.textContent = cookie.name;
        // Adds <name> within <cookie>
        cookieEl.appendChild(nameEl);

        // Creates <domain> element (same process as above)
        const domainEl = xml.createElement("domain");
        domainEl.textContent = cookie.domain;
        cookieEl.appendChild(domainEl);

        // Creates <path> element (same process)
        const pathEl = xml.createElement("path");
        pathEl.textContent = cookie.path;
        cookieEl.appendChild(pathEl);
        
        // Creates <expires> element
        const expiresEl = xml.createElement("expires");
        // Since expires has a number data type, a String method is used to convert to string.
        expiresEl.textContent = String(cookie.expires);
        cookieEl.appendChild(expiresEl);
        
        // Creates <date_collected> element
        const dateCollectedEl = xml.createElement("date_collected");
        dateCollectedEl.textContent = cookie.date_collected;
        cookieEl.appendChild(dateCollectedEl);

        // Creates <date_expires> element
        const dateExpiresEl = xml.createElement("date_expires");
        dateExpiresEl.textContent = cookie.date_expires;
        cookieEl.appendChild(dateExpiresEl);

        // Creates <httpOnly> element
        const httpOnlyEl = xml.createElement("httpOnly");
        // Since <httpOnly> is a boolean, String() converts that to a string.
        httpOnlyEl.textContent = String(cookie.httpOnly);
        cookieEl.appendChild(httpOnlyEl);

        // Creates <secure> element
        const secureEl = xml.createElement("secure");
        // Converts boolean --> string
        secureEl.textContent = String(cookie.secure);
        cookieEl.appendChild(secureEl);

        // Creates <sameSite> element
        const sameSiteEl = xml.createElement("sameSite");
        sameSiteEl.textContent = cookie.sameSite;
        cookieEl.appendChild(sameSiteEl);

        // Creates <isThirdParty> element
        const isThirdPartyEl = xml.createElement("isThirdParty");
        isThirdPartyEl.textContent = String(cookie.isThirdParty);
        cookieEl.appendChild(isThirdPartyEl);

        // Attaches element <cookie> to <cookies>
        cookiesEl.appendChild(cookieEl);
    }

    // Converts XML contents to string
    // Source: https://developer.mozilla.org/en-US/docs/Web/API/XMLSerializer
    const s = new XMLSerializer();
    return s.serializeToString(xml);
}

// Function used to download the XML text given a chosen URL
// Blob source: https://developer.mozilla.org/en-US/docs/Web/API/Blob 
export function downloadXMLCookie(xmlToText: string, urlName: string): void {
    const b = new Blob([xmlToText], { type: "application/xml"});
    // Temporary URL as a download source
    const url = URL.createObjectURL(b);

    // Creates a hyperlink
    const urlLink = document.createElement("a");
    // Download link
    urlLink.href = url;

    // This is to ensure all URLs can be passed as files where certain symbols are managed.
    // i.e. "https://www.url.com"
    const safeURL = urlName.replace(/[^a-z0-9]/gi, "_");

    // Download linked contents as a "_cookies.xml" file
    urlLink.download = `${safeURL}_cookies.xml`;

    // Download trigger
    urlLink.click();

    // Temporary URL released
    URL.revokeObjectURL(url);
}