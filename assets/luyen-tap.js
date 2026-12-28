// Luyện tập: chọn đáp án hoặc viết tay, xác nhận rồi mới hiện lời giải.
// Tiến độ lưu trong trình duyệt của người học, không gửi đi đâu.
{
  const root = document.getElementById('luyen-tap-app');
  const { mcq, essay } = window.LT_DATA, text = window.LT_TEXT || {};
  const KEY = 'hk2671-luyen-tap', SUB = { csdl: 'Cơ sở dữ liệu', htmt: 'Hệ thống máy tính', hqt: 'Hệ quản trị CSDL', hdh: 'Hệ điều hành' };
  const MARK = { ok: 'Đúng', mid: 'Gần đúng', no: 'Sai' };
  let db = { m: {}, e: {}, v: {} }, canSave = true;
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) db = { ...db, ...s }; } catch { canSave = false; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); canSave = true; } catch { canSave = false; } };
  const v = { s: 'csdl', k: 'm', g: '', only: false, i: 0, ...db.v };
  let pick = null, ask = false, wipe = false;
  const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');

  const all = () => (v.k === 'm' ? mcq : essay).filter(q => q.s === v.s);
  // 'ok' | 'no' | 'mid' | 'open' (đã xem đáp án, chưa tự chấm) | ''
  const state = q => v.k === 'm'
    ? (q.id in db.m ? (db.m[q.id] === q.a ? 'ok' : 'no') : '')
    : (db.e[q.id] ? db.e[q.id].mark || 'open' : '');
  // Danh sách câu sai được chốt lúc bật lọc, để làm lại xong câu vẫn còn đó.
  let list = [], wrong = null;
  const freeze = () => { wrong = v.only ? new Set(all().filter(q => ['no', 'mid'].includes(state(q))).map(q => q.id)) : null; };
  const refresh = () => {
    list = all().filter(q => (!v.g || q.g === v.g) && (!v.only || wrong.has(q.id)));
    v.i = Math.min(Math.max(v.i, 0), Math.max(list.length - 1, 0));
  };
  const btn = (act, label, cls = '', extra = '') => `<button type="button" data-act="${act}" class="${cls}" ${extra}>${label}</button>`;

  const mcqHtml = q => {
    const done = q.id in db.m, chosen = done ? db.m[q.id] : pick, t = q.q ? q : text[q.id];
    const opts = t ? t.o : ['Đáp án A', 'Đáp án B', 'Đáp án C', 'Đáp án D'];
    const L = 'ABCD';
    return (t ? `<p class="lt-q">${esc(t.q)}</p>` : `<p class="lt-q">Mở file ôn tập của thầy, đọc <b>câu ${q.n}</b> của chương này rồi chọn đáp án.</p>`)
      + `<div class="lt-o" role="radiogroup" aria-label="Các lựa chọn">` + opts.map((o, i) => {
        const c = done ? (i === q.a ? 'ok' : i === chosen ? 'no' : '') : '';
        const tag = done ? (i === q.a ? '✓ Đáp án' : i === chosen ? '✗ Bạn chọn' : '') : '';
        return `<button type="button" role="radio" data-act="pick" data-n="${i}" class="${c}" aria-checked="${i === chosen}" ${done ? 'disabled' : ''}><b>${L[i]}</b><span>${esc(o)}</span><i>${tag}</i></button>`;
      }).join('') + `</div>`
      + (done
        ? `<div class="lt-r" role="status"><p><b>${chosen === q.a ? 'Đúng.' : `Chưa đúng. Đáp án là ${L[q.a]}.`}</b> ${esc(q.e)}</p></div><div class="lt-row">${btn('next', 'Câu tiếp', 'main wide')}${btn('redo', 'Làm lại câu này', 'wide')}</div>`
        : `<div class="lt-row">${btn('confirm', 'Xác nhận đáp án', 'main wide', pick === null ? 'disabled' : '')}${btn('next', 'Bỏ qua', 'wide')}</div>`);
  };

  const essayHtml = q => {
    const r = db.e[q.id];
    let h = `<div class="lt-q h">${q.q}</div>`;
    if (!r) return h + (ask
      ? `<div class="lt-ask"><p><b>Bạn đã viết xong ra giấy chưa?</b> Xem đáp án rồi thì khó biết mình tự làm được đến đâu.</p><div class="lt-row" style="margin:0">${btn('show', 'Đã viết xong, hiện đáp án', 'main wide')}${btn('unask', 'Chưa, viết tiếp', 'wide')}</div></div>`
      : `<p>Viết ra giấy trước, khoảng ${q.m} phút.</p><div class="lt-row">${btn('ask', 'Tôi đã viết xong', 'main wide')}${btn('next', 'Bỏ qua', 'wide')}</div>`);
    return h + `<div class="lt-r"><p><b>Đáp án tham khảo</b></p>${q.a}</div><p><b>Đối chiếu với bài viết tay</b>: tích ý nào bạn có.</p><ul class="lt-c">`
      + q.c.map((c, i) => `<li><label><input type="checkbox" id="lt-c${i}" data-n="${i}" ${r.t?.includes(i) ? 'checked' : ''}><span>${esc(c)}</span></label></li>`).join('')
      + `</ul><p><b>Tự chấm</b></p><div class="lt-row">${Object.entries(MARK).map(([k, l]) => btn('mark', l, '', `data-n="${k}" aria-pressed="${r.mark === k}"`)).join('')}</div>`
      + `<div class="lt-row">${btn('next', 'Câu tiếp', 'main wide')}${btn('redo', 'Che đáp án, làm lại', 'wide')}</div>`;
  };

  const draw = focus => {
    refresh(); db.v = v; save();
    const a = all(), S = a.map(state), n = x => S.filter(s => s === x).length, q = list[v.i];
    const groups = [...new Set(a.map(x => x.g))];
    const sym = { ok: '✓', no: '✗', mid: '~', open: '•' }, say = { ok: 'đúng', no: 'sai', mid: 'gần đúng', open: 'chưa tự chấm', '': 'chưa làm' };
    root.innerHTML = `<div class="lt-row" role="group" aria-label="Môn">${Object.entries(SUB).map(([k, l]) => btn('sub', l, '', `data-n="${k}" aria-pressed="${v.s === k}"`)).join('')}</div>
      <div class="lt-row" role="group" aria-label="Dạng bài">${btn('kind', 'Trắc nghiệm', '', `data-n="m" aria-pressed="${v.k === 'm'}"`)}${btn('kind', 'Tự luận viết tay', '', `data-n="e" aria-pressed="${v.k === 'e'}"`)}
      ${groups.length > 1 ? `<select id="lt-g" aria-label="Phần"><option value="">Tất cả các phần</option>${groups.map(g => `<option ${g === v.g ? 'selected' : ''}>${esc(g)}</option>`).join('')}</select>` : ''}
      ${btn('only', 'Chỉ câu sai', '', `aria-pressed="${v.only}"`)}</div>
      <p class="lt-stat">Đã làm <b>${S.filter(Boolean).length}/${a.length}</b> · đúng ${n('ok')}${v.k === 'e' ? ` · gần đúng ${n('mid')}` : ''} · sai ${n('no')}${canSave ? '' : ' · <b>Trình duyệt này không lưu được tiến độ.</b>'}</p>
      <ol class="lt-grid" aria-label="Danh sách câu">${list.map((x, i) => { const s = state(x); return `<li>${btn('go', `${i + 1}${s ? `<br>${sym[s]}` : ''}`, s, `data-n="${i}" aria-pressed="${i === v.i}" aria-label="Câu ${i + 1}, ${say[s]}"`)}</li>`; }).join('')}</ol>
      ${q ? `<h2 tabindex="-1">Câu ${v.i + 1}/${list.length} · ${esc(q.g)}</h2>${v.k === 'm' ? mcqHtml(q) : essayHtml(q)}` : `<p>${v.only ? 'Không có câu sai nào ở phần này.' : 'Chưa có câu hỏi.'}</p>`}
      ${wipe ? `<div class="lt-ask"><p>Xóa kết quả <b>${v.k === 'm' ? 'trắc nghiệm' : 'tự luận'} môn ${SUB[v.s]}</b> để làm lại từ đầu?</p><div class="lt-row" style="margin:0">${btn('wipe2', 'Xóa kết quả')}${btn('unwipe', 'Giữ lại')}</div></div>` : S.some(Boolean) ? `<div class="lt-row">${btn('wipe', 'Làm lại từ đầu phần này')}</div>` : ''}`;
    if (focus) { const h = root.querySelector('h2'); if (h) { h.focus({ preventScroll: true }); const nav = ['nav', '.lich-thanh'].reduce((h, s) => h + (document.querySelector(s)?.offsetHeight || 0), 0); scrollTo(0, h.getBoundingClientRect().top + scrollY - nav - 14); } }
  };

  // Phần có quá nhiều câu thì mở sẵn chương đầu cho gọn.
  const start = o => { Object.assign(v, { g: '', i: 0, only: false }, o); const a = all(); if (a.length > 40) v.g = a[0].g; };
  const reset = () => { pick = null; ask = false; wipe = false; };
  root.addEventListener('click', ev => {
    const b = ev.target.closest('button[data-act]'); if (!b || b.disabled) return;
    const n = b.dataset.n, q = list[v.i]; let focus = false;
    const keep = `[data-act="${b.dataset.act}"]` + (n === undefined ? '' : `[data-n="${n}"]`);
    switch (b.dataset.act) {
      case 'sub': reset(); start({ s: n }); break;
      case 'kind': reset(); start({ k: n }); break;
      case 'only': reset(); v.only = !v.only; v.i = 0; freeze(); break;
      case 'go': reset(); v.i = +n; focus = true; break;
      case 'pick': pick = +n; break;
      case 'confirm': if (pick === null) return; db.m[q.id] = pick; pick = null; break;
      case 'next': reset(); v.i = (v.i + 1) % list.length; focus = true; break;
      case 'redo': reset(); delete (v.k === 'm' ? db.m : db.e)[q.id]; focus = true; break;
      case 'ask': ask = true; break;
      case 'unask': ask = false; break;
      case 'show': ask = false; db.e[q.id] = { t: [], mark: '' }; break;
      case 'mark': db.e[q.id].mark = n; break;
      case 'wipe': wipe = true; break;
      case 'unwipe': wipe = false; break;
      case 'wipe2': all().forEach(x => delete (v.k === 'm' ? db.m : db.e)[x.id]); reset(); v.i = 0; v.only = false; break;
    }
    draw(focus);
    if (!focus) (root.querySelector(keep) || root.querySelector('.main:not(:disabled)'))?.focus({ preventScroll: true });
  });
  root.addEventListener('change', ev => {
    if (ev.target.id === 'lt-g') { reset(); v.g = ev.target.value; v.i = 0; draw(); root.querySelector('#lt-g')?.focus(); }
    else if (ev.target.type === 'checkbox') { db.e[list[v.i].id].t = [...root.querySelectorAll('.lt-c input:checked')].map(c => +c.dataset.n); save(); }
  });
  const at = location.hash.slice(1);
  if (SUB[at] && at !== v.s) start({ s: at });
  freeze(); draw();
}
