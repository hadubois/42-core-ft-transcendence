export class LocalTournament {
    private players: string[] = [];
    private matches: any = [
        {id: 1, p1: null, p2: null, winner: null},
        {id: 2, p1: null, p2: null, winner: null},
        {id: 3, p1: null, p2: null, winner: null}
    ];
    private currentMatch: number = 1;
    public container: HTMLDivElement | null = null;

    public constructor() {}

    getPlayers() {
        return this.players
    }

    getCurrentMatch() {
        const game = this.matches.find((g: any) => !g.winner);
        return game ? game.id : null;
    }

    getNextMatching() {
        if (this.players.length != 4)
            return "no match yet";

        const matchId = this.getCurrentMatch();
        if (matchId === null)
            return "no match yet";

        return this.matches[matchId -1];
    }

    setPlayers(players: string[]) {
        this.players = players;
    }

    setQuarter() {
        if (this.players.length === 4) {
            this.matches[0].p1 = this.players[0];
            this.matches[0].p2 = this.players[1];
            this.matches[1].p1 = this.players[2];
            this.matches[1].p2 = this.players[3];
        }
    }

    setFinal() {
        this.matches[2].p1 = this.matches[0].winner;
        this.matches[2].p2 = this.matches[1].winner;
    }

    setMatchWinner(matchId: number, winner: string) {
        this.matches[matchId - 1].winner = winner
        if (matchId === 2)
            this.setFinal()
    }

    pushPlayer(name: string) {
        this.players.push(name);
    }
};