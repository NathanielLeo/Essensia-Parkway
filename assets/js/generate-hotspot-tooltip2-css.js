const fs = require('fs');
const path = require('path');

const inputPath = path.join(__dirname, '../css/megapixel.css'); // Đường dẫn tới file CSS gốc
const outputPath = path.join(__dirname, '../css/hotspot-tooltip2.css'); // File CSS mới

const css = fs.readFileSync(inputPath, 'utf8');

// Regex tìm tất cả selector bắt đầu bằng .hotspot-tooltip
const regex = /(\.hotspot-tooltip[^{]*\{[^}]*\})/g;

let matches = css.match(regex);

if (matches) {
    // Đổi selector .hotspot-tooltip thành .hotspot-tooltip2
    let newCss = matches.map(rule =>
        rule.replace(/\.hotspot-tooltip/g, '.hotspot-tooltip2')
    ).join('\n\n');

    fs.writeFileSync(outputPath, newCss, 'utf8');
    console.log('Đã tạo file hotspot-tooltip2.css thành công!');
} else {
    console.log('Không tìm thấy rule .hotspot-tooltip nào!');
}