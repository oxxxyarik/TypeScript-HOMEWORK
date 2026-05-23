class Stack<T> {
    private items: T[] = [];

    push(item: T): void {
        this.items.push(item);
    }

    pop(): T | undefined {
        return this.items.pop();
    }

    size(): number {
        return this.items.length;
    }
}

class HanoiTower<T = number> {
    private source: Stack<T> = new Stack<T>();
    private target: Stack<T> = new Stack<T>();
    private aux: Stack<T> = new Stack<T>();

    constructor(
        private sourceName: string = 'First',
        private targetName: string = 'Second',
        private auxName: string = 'Third'
    ) {}

    addDisks(disks: T[]): void {
        disks.forEach(d => this.source.push(d));
    }

    solve(): void {
        this.move(this.source.size(), this.source, this.target, this.aux);
    }

    private move(n: number, src: Stack<T>, dest: Stack<T>, aux: Stack<T>): void {
        if (n > 0) {
            this.move(n - 1, src, aux, dest);
            const disk = src.pop()!;
            dest.push(disk);
            console.log(`Переместить диск ${disk} с ${this.getName(src)} на ${this.getName(dest)}`);
            this.move(n - 1, aux, dest, src);
        }
    }

    private getName(stack: Stack<T>): string {
        if (stack === this.source) return this.sourceName;
        if (stack === this.target) return this.targetName;
        return this.auxName;
    }
}

const hanoiNumber = new HanoiTower();
hanoiNumber.addDisks([3, 2, 1]);
hanoiNumber.solve();

const hanoiString = new HanoiTower<string>('A', 'C', 'B');
hanoiString.addDisks(["C", "B", "A"]);
hanoiString.solve();
