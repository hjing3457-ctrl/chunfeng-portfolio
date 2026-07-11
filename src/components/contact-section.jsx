import { profile } from '../data/profile.js';

function ContactSection() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-panel">
        <p className="eyebrow">Contact</p>
        <h2>来聊聊</h2>
        <p>聊 AI，也可以聊产品、工具、音乐，或者最近遇到的一个小问题。</p>
        <div className="contact-actions">
          <a className="button button-primary" href={`mailto:${profile.contacts.email}`}>
            {profile.contacts.email}
          </a>
          <span className="button button-secondary">微信：{profile.contacts.wechat}</span>
        </div>
        <a className="back-top" href="#home">
          返回顶部 ↑
        </a>
      </div>
    </section>
  );
}

export default ContactSection;
