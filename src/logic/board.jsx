export const checkCol= (boardToCheck, index) => {
  const auxIdx = index - (Math.floor(index / 3) * 3)
  if (boardToCheck[auxIdx] &&
    boardToCheck[auxIdx] === boardToCheck[auxIdx + 3] &&
    boardToCheck[auxIdx] === boardToCheck[auxIdx + 6]){
    return boardToCheck[index]
  }else{
    return null
  }
}

export const checkRow = (boardToCheck, index) => {
  const auxIdx = index - (index % 3)
  if ( boardToCheck[auxIdx] &&
    boardToCheck[auxIdx] === boardToCheck[auxIdx + 1] &&
    boardToCheck[auxIdx] === boardToCheck[auxIdx + 2]){
    return boardToCheck[index]
  }else{
    return null
  }
}

export const checkCross = (boardToCheck) => {
  if(boardToCheck[4] === boardToCheck[0] && boardToCheck[0] === boardToCheck[8]){
    return boardToCheck[4]
  }
  if(boardToCheck[4] === boardToCheck[2] && boardToCheck[2] === boardToCheck[6]){
    return boardToCheck[4]
  }
  return null
}
