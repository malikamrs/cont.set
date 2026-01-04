import Team from '../index';

describe('Team class', () => {
    test('should add a character to the team', () => {
        const team = new Team();
        const char1 = { name: 'Bowman', type: 'Bowman' };

        team.add(char1);

        expect(team.members.has(char1)).toBe(true);
        expect(team.members.size).toBe(1);
    });

    test('should throw error when adding duplicate character', () => {
        const team = new Team();
        const char1 = { name: 'Bowman', type: 'Bowman' };

        team.add(char1);

        expect(() => {
            team.add(char1);
        }).toThrow('Character already exists');
    });

    test('should add multiple characters with addAll', () => {
        const team = new Team();
        const char1 = { name: 'Bowman', type: 'Bowman' };
        const char2 = { name: 'Swordsman', type: 'Swordsman' };

        team.addAll(char1, char2);

        expect(team.members.has(char1)).toBe(true);
        expect(team.members.has(char2)).toBe(true);
        expect(team.members.size).toBe(2);
    });

    test('should not add duplicates in addAll', () => {
        const team = new Team();
        const char1 = { name: 'Bowman', type: 'Bowman' };
        const char2 = { name: 'Swordsman', type: 'Swordsman' };

        team.addAll(char1, char2, char1);

        expect(team.members.size).toBe(2);
    });

    test('should convert members to array', () => {
        const team = new Team();
        const char1 = { name: 'Bowman', type: 'Bowman' };
        const char2 = { name: 'Swordsman', type: 'Swordsman' };

        team.addAll(char1, char2);
        const received = team.toArray();

        expect(Array.isArray(received)).toBe(true);
        expect(received.length).toBe(2);
        expect(received).toContain(char1);
        expect(received).toContain(char2);
    });
});
