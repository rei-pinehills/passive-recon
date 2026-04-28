const CORS_PROXY = "https://api.allorigins.win/raw?url=";

async function fetchText(url) {
    try {
        const response = await fetch(CORS_PROXY + encodeURIComponent(url));
        if (!response.ok) return null;
        return await response.text();
    } catch {
        return null;
    }
}
async function scan() {
    const input = document.getElementById("url-input").value.trim();
    if (!input) return;

    const base = input.endsWith("/") ? input.slice(0, -1) : input;

    document.getElementById("results").classList.remove("hidden");


    //robots.txt
    const robotsText = await fetchText(base + "/robots.txt");
    const robotsDiv = document.getElementById("robots-result");

    if (robotsText) {
        robotsDiv.innerHTML = `<div class="content-box">${robotsText}</div>`;
    } else {
        robotsDiv.innerHTML = `<div class="error-box">robots.txt not found</div>`;
    }

    //sitemap.xml
    const sitemapText = await fetchText(base + "/sitemap.xml");
    const sitemapDiv = document.getElementById("sitemap-result");
    if (sitemapText) {
        sitemapDiv.innerHTML = `<div class="content-box">${sitemapText}</div>`;
    } else {
        sitemapDiv.innerHTML = `<div class="error-box">sitemap.xml not found</div>`;
    }

    //favicon
    const faviconUrl = base + "/favicon.ico";
    const faviconDiv = document.getElementById("favicon-result");
    faviconDiv.innerHTML = `
    <div class="content-box">
    <img class="favicon-img" src="${faviconUrl}" onerror="this.style.display='none'">
    <span>${faviconUrl}</span>
    </div>
    `;
}