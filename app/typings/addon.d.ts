declare module '*.node' {
  export class Bot {
    constructor(fen: string, color: 0 | 1, searchDepth: number);

    applyMoves(moves: string): void;
    destroy(): void;
    makeMove(): number | null;
  }

  const bot: {
    default: typeof Bot;
  };

  export default bot;
}
