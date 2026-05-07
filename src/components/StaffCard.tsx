import type { StaffMember } from '../data/staff';
import { MessageCircle } from 'lucide-react';

interface StaffCardProps {
  member: StaffMember;
  isProminent?: boolean;
}

const StaffCard: React.FC<StaffCardProps> = ({ member, isProminent }) => {
  return (
    <div className={`staff-card ${isProminent ? 'prominent' : ''}`}>
      <div className="staff-avatar">
        {member.image ? (
          <img src={member.image} alt={member.name} className="profile-img" />
        ) : (
          <div className="avatar-placeholder">
            {member.name.charAt(0)}
          </div>
        )}
      </div>
      <div className="staff-info">
        <h3>{member.name}</h3>
        <p className="role">{member.role}</p>
        <div className="social-links">
          <a href={member.socials.ig} target="_blank" rel="noopener noreferrer" className="social-icon-img" title="Instagram">
            <img src="/icons/instagram.png" alt="Instagram" />
          </a>
          {member.socials.fb && (
            <a href={member.socials.fb} target="_blank" rel="noopener noreferrer" className="social-icon-img" title="Facebook">
              <img src="/icons/facebook.png" alt="Facebook" />
            </a>
          )}
          {member.socials.lineNote && (
            <div className="line-note" title="Line">
              <MessageCircle size={12} />
              <span>{member.socials.lineNote}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StaffCard;
