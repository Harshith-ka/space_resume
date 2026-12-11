import { describe, it, expect } from 'vitest';
import { resumeData, ResumeDataSchema } from '@/data/resume';

describe('Resume Data & Schema Validation', () => {
  it('validates the complete resumeData object against ResumeDataSchema', () => {
    const result = ResumeDataSchema.safeParse(resumeData);
    expect(result.success).toBe(true);
  });

  it('contains valid skills with category, radar coordinates and descriptions', () => {
    expect(resumeData.skills.length).toBeGreaterThanOrEqual(10);
    resumeData.skills.forEach((skill) => {
      expect(skill.radarAngle).toBeGreaterThanOrEqual(0);
      expect(skill.radarAngle).toBeLessThanOrEqual(360);
      expect(skill.radarDistance).toBeGreaterThan(0);
      expect(skill.radarDistance).toBeLessThanOrEqual(1);
      expect(skill.name.length).toBeGreaterThan(0);
    });
  });

  it('contains valid missions with slug, missionCode, and technical architecture', () => {
    expect(resumeData.missions.length).toBeGreaterThanOrEqual(3);
    resumeData.missions.forEach((mission) => {
      expect(mission.slug).toBeTruthy();
      expect(mission.missionCode).toMatch(/^MISSION-\d+/);
      expect(mission.keyFeatures.length).toBeGreaterThan(0);
      expect(mission.technologies.length).toBeGreaterThan(0);
    });
  });

  it('contains valid flight history timeline records', () => {
    expect(resumeData.flightHistory.length).toBeGreaterThanOrEqual(2);
    resumeData.flightHistory.forEach((item) => {
      expect(item.organization).toBeTruthy();
      expect(item.role).toBeTruthy();
      expect(item.achievements.length).toBeGreaterThan(0);
    });
  });
});
