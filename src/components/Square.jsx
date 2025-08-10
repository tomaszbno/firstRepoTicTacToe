export const Square = ({ children , isSelected, updateBoard, index }) => {
  const className= `square ${isSelected ? 'is-selected' : ''}`

//es llamada y llama a updateBoard cuando hay un click
  const handleClick= () => {
    updateBoard(index)
  }

  return(
    <div onClick = {handleClick} className={className}>
      { children }
    </div>
  )
}
