// Lịch thi ở đầu mọi trang: danh sách đủ 4 môn, và một dòng môn sắp thi luôn dính trên cùng khi cuộn.
{
  const EXAMS = [ // tên, ngày trong tuần, ngày thi, giờ bắt đầu, giờ kết thúc
    ['Cơ sở dữ liệu', 'T7', '2027-01-09', '9:30', '10:30'],
    ['Hệ thống máy tính', 'T7', '2027-01-09', '13:15', '14:45'],
    ['Hệ quản trị CSDL', 'CN', '2027-01-10', '9:30', '10:30'],
    ['Lý thuyết hệ điều hành', 'CN', '2027-01-10', '13:15', '14:45'],
  ];
  const at = (d, h) => Date.parse(`${d}T${h.padStart(5, '0')}:00+07:00`);
  const dayNo = t => Math.floor((t + 7 * 36e5) / 864e5); // số thứ tự ngày theo giờ Việt Nam
  const dm = d => `${+d.slice(8)}/${+d.slice(5, 7)}`;
  const st = document.createElement('style');
  st.textContent = `.lich-ds{max-width:620px;margin:16px 0 0;padding:0;list-style:none;font-size:16px;line-height:1.4;text-align:left}
.page-header .lich-ds{margin-inline:auto}
.lich-ds li{display:flex;flex-wrap:wrap;justify-content:space-between;column-gap:16px;padding:7px 0;border-top:1px solid currentColor}
.lich-ds li.sap{font-weight:700}.lich-ds li.xong{text-decoration:line-through;opacity:.75}
.lich-thanh{position:sticky;top:0;z-index:5;background:#161615;color:#fff;padding:9px max(4vw,16px);font-size:15px;line-height:1.35}
.lich-thanh b{color:#ffe600}.lich-thanh+nav{top:var(--lich-h,38px)!important}`;
  document.head.append(st);
  const start = () => {
    const header = document.querySelector('header'); if (!header) return;
    const ul = document.createElement('ul'), bar = document.createElement('div');
    ul.className = 'lich-ds'; ul.setAttribute('aria-label', 'Lịch thi'); bar.className = 'lich-thanh';
    header.append(ul); header.after(bar);
    const draw = () => {
      const now = Date.now(), next = EXAMS.find(e => now < at(e[2], e[4]));
      ul.innerHTML = EXAMS.map(e => `<li class="${e === next ? 'sap' : now >= at(e[2], e[4]) ? 'xong' : ''}"><span>${e[0]}</span><span>${e[1]} ${dm(e[2])}, ${e[3]}–${e[4]}</span></li>`).join('')
        + (window.LICH_NOI ? `<li><span>${window.LICH_NOI}</span></li>` : '');
      if (!next) bar.textContent = 'Đã thi xong cả 4 môn.';
      else {
        const n = dayNo(at(next[2], next[3])) - dayNo(now);
        const left = now >= at(next[2], next[3]) ? 'đang thi' : n === 0 ? 'hôm nay' : n === 1 ? 'ngày mai' : `còn ${n} ngày`;
        bar.innerHTML = `Thi ${next[0]}: ${next[1]} ${dm(next[2])}, ${next[3]} · <b>${left}</b>`;
      }
      document.documentElement.style.setProperty('--lich-h', bar.offsetHeight + 'px');
    };
    draw(); setInterval(draw, 6e4); addEventListener('resize', draw);
    document.addEventListener('visibilitychange', () => document.hidden || draw());
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
}
