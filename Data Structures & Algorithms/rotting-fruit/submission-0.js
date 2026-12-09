class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    orangesRotting(grid) {
        const ROTTEN = 2;
    const FRESH = 1;
    let total_fresh = 0
    const COLS = grid[0].length;
    const ROWS = grid.length;

    console.log(ROWS, "<< ini rows");
    console.log(COLS, "<< ini cols")

    const direction = [[0,1], [0,-1], [1,0], [-1,0]]
    const queue = []

    // read all the grid to count the rotten and the fresh
    for (let i = 0; i <  ROWS; i++) {
        for (let j = 0 ; j< COLS; j ++) {
            const item = grid[i][j];
            if (item === FRESH) {
                total_fresh++
            } else if (item === ROTTEN) {
                queue.push([i,j,0])
            }
            console.log(item , "<< ini item")
        }
    }

    if (total_fresh === 0 && queue.length === 0) return 0
    if (queue.length === 0 && total_fresh > 0) return -1;
    if (queue.length === 0 && total_fresh === 0) return 0

    let head = 0;
    while (head < queue.length) {
        console.log(queue, "<< ini que")
        const item = queue[head];
        head++
        const r = item[0];
        const c = item[1];
        const distance = item[2]

        for (let i = 0 ; i < direction.length; i++) {
            const nextR = r + direction[i][0];
            const nextC = c + direction[i][1]
            const nextDistance = distance + 1

            if (nextC > COLS -1 || nextR > ROWS - 1 || nextC < 0 || nextR < 0 || grid[nextR][nextC] !== FRESH ) {
                continue
            }

            let nextItem = grid[nextR][nextC]
            if (nextItem === 1) {
                grid[nextR][nextC] = ROTTEN
                queue.push([nextR, nextC, nextDistance])
                total_fresh--
            }

        }

    }

    if (total_fresh !== 0) {
        return -1
    }
    const last_queue = queue[head-1]
    return last_queue[2]

    }
}
