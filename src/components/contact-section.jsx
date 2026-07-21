import { profile } from '../data/profile.js';

function ContactSection() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-panel">
        <p className="eyebrow">Contact</p>
        <h2>期待相关工作机会</h2>
        <p>期待AI训练师、模型评测及多模态数据评估相关岗位，也欢迎交流SFT数据、RAG知识库与质量评测方法。</p>
        <div className="contact-extra">
          <span>所在地：{profile.contacts.location}</span>
          <span>电话 / 微信：{profile.contacts.wechat}</span>
        </div>
        <div className="contact-actions">
          <a className="button button-primary" href={`mailto:${profile.contacts.email}`}>邮件联系</a>
          <span className="button button-secondary">微信：{profile.contacts.wechat}</span>
        </div>
        <a className="back-top" href="#home">返回顶部 ↑</a>
      </div>
    </section>
  );
}

export default ContactSection;
