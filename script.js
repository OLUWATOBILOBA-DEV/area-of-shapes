const calculateTriangleArea = () => {
    const Base = document.getElementById('triangleInput1').value
    const Height = document.getElementById('triangleInput2').value
    const answer = (1/2 * (Base) * (Height)).toFixed(2)
    console.log(`${answer} cm²`);
    console.log(triangleDisplay.innerHTML);
    triangleDisplay.innerHTML = `${answer}cm²`
 }

 const calculateSquareArea = () => {
    const A = document.getElementById('squareInput').value
    const answer = (A**2).toFixed(2)
    console.log(`${answer} cm²`);
    console.log(squareDisplay.innerHTML);
    squareDisplay.innerHTML =` ${answer}cm²`
 }

const calculateCircleArea = () => {
    const pi =22/7
    const radius = document.getElementById('circleInput').value
    const answer = (pi * (radius**2)).toFixed(2)
    console.log(`${answer} cm²`);
    console.log(circleDisplay.innerHTML);
    circleDisplay.innerHTML = ` ${answer}cm² `
 }

 const calculateQuadrilateralArea = () => {
    const Length = document.getElementById('quadrilateralInput1').value
    const Width= document.getElementById('quadrilateralInput2').value
    const answer = ( (Length) * (Width)).toFixed(2)
    console.log(`${answer} m²`);
    console.log(quadrilateralDisplay.innerHTML);
    quadrilateralDisplay.innerHTML = ` ${answer}m² `
 }

  const calculateRhombusArea = () => {
    const Diagonal1= document.getElementById('rhombusInput1').value
    const Diagonal2= document.getElementById('rhombusInput2').value
    const answer = ( (1/2) * (Diagonal1) * (Diagonal2)).toFixed(2)
    console.log(`${answer} cm²`);
    console.log(rhombusDisplay.innerHTML);
    rhombusDisplay.innerHTML = ` ${answer}cm² `
 }

 const calculateTrapeziumArea = () => {
    const baseUp= document.getElementById('trapeziumInput3').value
    const baseDown= document.getElementById('trapeziumInput2').value
    const heightOfTrapezium= document.getElementById('trapeziumInput3').value
    const answer = ( (1/2) * (baseUp + baseDown) * (heightOfTrapezium)).toFixed(2)
    console.log(`${answer} cm²`);
    console.log(trapeziumDisplay.innerHTML);
    trapeziumDisplay.innerHTML = ` ${answer}cm² `
 }

  const calculateParallelogramArea = () => {
    const parallelogramBase= document.getElementById('parallelogramInput1').value
    const parallelogramHeight= document.getElementById('parallelogramInput2').value
    const answer = ( (parallelogramBase) * (parallelogramHeight)).toFixed(0)
    console.log(`${answer} cm²`);
    console.log(parallelogramDisplay.innerHTML);
    parallelogramDisplay.innerHTML = ` ${answer}cm² `
 }

 const calculateBodyMassIndexArea = () => {
    const weightOfTheBody = document.getElementById('bodyMassIndexInput1').value
    const heightOfTheBody= document.getElementById('bodyMassIndexInput2').value
    const answer = ( (weightOfTheBody) / (heightOfTheBody**2)).toFixed(2)
    console.log(`${answer} kg/m²`);
    console.log(bodyMassIndexDisplay.innerHTML);
    bodyMassIndexDisplay.innerHTML = ` ${answer}kg/m² `
 }
