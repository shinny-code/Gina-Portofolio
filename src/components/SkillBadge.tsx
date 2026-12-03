import "../styling/SkillBadge.css";

export interface SkillBadgeData {
  /** Nama lengkap skill, contoh: "React" */
  name: string;
  /** 1-3 huruf yang tampil di dalam logo, contoh: "R" */
  short: string;
  /** Sudut gradient (derajat) supaya tiap badge punya nuansa sedikit berbeda tapi tetap senada */
  angle?: number;
}

const SkillBadge = ({ name, short, angle = 135 }: SkillBadgeData) => {
  return (
    <div className="skill-badge">
      <div
        className="skill-badge-logo"
        style={{ background: `linear-gradient(${angle}deg, var(--color-blue), var(--color-purple))` }}
      >
        <span>{short}</span>
      </div>
      <span className="skill-badge-name">{name}</span>
    </div>
  );
};

export default SkillBadge;
