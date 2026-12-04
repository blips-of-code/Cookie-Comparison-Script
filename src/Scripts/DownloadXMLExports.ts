
// Utility
import { makeXMLCookie, downloadXMLCookie} from '../../scripts/XMLExport.ts'

// Types
import { type WebsiteResult } from '../../scripts/Types.ts'

// Data
import cookies from '../../public/data/cookies.json'


// this is meant to take the functions to create the xml exports and make each for the websites
// Creates an XML for the exported cookies for each website

export function MakeWebsiteDownload(_siteURL: string): void {
    // console.log(cookies);
    cookies.forEach(entry => {
        // console.log(entry.website, _siteURL);
        if(entry.website.includes(_siteURL)){
            downloadXMLCookie(makeXMLCookie(entry as WebsiteResult), _siteURL);
        }
        
    });
}

