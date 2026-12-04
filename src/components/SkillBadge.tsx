import "../styling/SkillBadge.css";

export interface SkillBadgeData {
  /** Nama lengkap skill, contoh: "React" */
  name: string;
  /** Teks fallback jika gambar logo tidak diberikan */
  short?: string;
  /** Import gambar logo skill dari assets */
  logo?: string;
  /** Sudut gradient (derajat) supaya tiap badge punya nuansa sedikit berbeda tapi tetap senada */
  angle?: number;
}

const SkillBadge = ({ name, short, logo, angle = 135 }: SkillBadgeData) => {
  return (
    <div className="skill-badge">
      <div
        className="skill-badge-logo"
        style={{
          background: logo
            ? "rgba(255, 255, 255, 0.95)"
            : `linear-gradient(${angle}deg, var(--color-blue), var(--color-purple))`,
        }}
      >
        {logo ? <img src={logo} alt="" /> : <span>{short ?? name.slice(0, 1)}</span>}
      </div>
      <span className="skill-badge-name">{name}</span>
    </div>
  );
};

export default SkillBadge;
