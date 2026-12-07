<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="zh-CN">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <title>XML 网站地图 | 墙外机场 (fanqiangjichang.cc)</title>
        <style>
          body {
            margin: 0;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
            background: #F7F6F2;
            color: #25272B;
            line-height: 1.6;
          }
          .wrap {
            max-width: 1020px;
            margin: 32px auto;
            padding: 0 18px;
          }
          .card {
            background: #FFFFFF;
            border: 1px solid #E7E5DF;
            border-radius: 14px;
            padding: 28px 30px;
            box-shadow: 0 4px 16px rgba(37, 39, 43, 0.04);
          }
          .kicker {
            display: inline-block;
            font-size: 12px;
            font-weight: 700;
            color: #BC6227;
            background: #FFF1E5;
            border: 1px solid #F2CFA9;
            padding: 2px 10px;
            border-radius: 999px;
            margin-bottom: 10px;
          }
          h1 {
            margin: 0 0 8px;
            font-size: 24px;
            color: #25272B;
          }
          p {
            margin: 0 0 18px;
            color: #5A5E66;
            font-size: 14px;
          }
          a {
            color: #D97736;
            text-decoration: none;
            font-weight: 500;
          }
          a:hover {
            color: #BC6227;
            text-decoration: underline;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            font-size: 14px;
            border: 1px solid #E7E5DF;
            border-radius: 8px;
            overflow: hidden;
          }
          th {
            background: #F2F0EA;
            color: #30343B;
            text-align: left;
            padding: 10px 14px;
            border-bottom: 1px solid #D6D3CB;
            font-weight: 700;
          }
          td {
            padding: 9px 14px;
            border-bottom: 1px solid #E7E5DF;
            word-break: break-all;
          }
          tr:nth-child(even) td {
            background: #FAF9F6;
          }
          tr:last-child td {
            border-bottom: none;
          }
          .mono {
            font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
            font-size: 12.5px;
            color: #74777D;
            white-space: nowrap;
          }
        </style>
      </head>
      <body>
        <div class="wrap">
          <div class="card">
            <div class="kicker">XML SITEMAP · QIANGWAI AIRPORT</div>
            <h1>墙外机场（fanqiangjichang.cc）网站地图</h1>
            <p>
              本文件为标准 XML Sitemap，供 Google、Bing 等搜索引擎抓取索引，同时提供可读表格方便人工核查。
              <a href="/">← 返回首页</a>
            </p>

            <xsl:if test="count(sitemap:sitemapindex/sitemap:sitemap) &gt; 0">
              <p>共包含 <strong><xsl:value-of select="count(sitemap:sitemapindex/sitemap:sitemap)"/></strong> 个子网站地图，点击下方链接查看全部页面列表：</p>
              <table>
                <thead>
                  <tr>
                    <th style="width:60px;">序号</th>
                    <th>子网站地图地址</th>
                    <th style="width:200px;">最后更新</th>
                  </tr>
                </thead>
                <tbody>
                  <xsl:for-each select="sitemap:sitemapindex/sitemap:sitemap">
                    <tr>
                      <td class="mono"><xsl:value-of select="position()"/></td>
                      <td><a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a></td>
                      <td class="mono"><xsl:value-of select="substring(sitemap:lastmod, 1, 10)"/></td>
                    </tr>
                  </xsl:for-each>
                </tbody>
              </table>
            </xsl:if>

            <xsl:if test="count(sitemap:urlset/sitemap:url) &gt; 0">
              <p>当前共收录 <strong><xsl:value-of select="count(sitemap:urlset/sitemap:url)"/></strong> 个有效索引页面：</p>
              <table>
                <thead>
                  <tr>
                    <th style="width:60px;">序号</th>
                    <th>页面 URL</th>
                    <th style="width:160px;">最后更新</th>
                  </tr>
                </thead>
                <tbody>
                  <xsl:for-each select="sitemap:urlset/sitemap:url">
                    <tr>
                      <td class="mono"><xsl:value-of select="position()"/></td>
                      <td><a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a></td>
                      <td class="mono"><xsl:value-of select="substring(sitemap:lastmod, 1, 10)"/></td>
                    </tr>
                  </xsl:for-each>
                </tbody>
              </table>
            </xsl:if>
          </div>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
