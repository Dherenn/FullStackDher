import { Button } from "react-bootstrap";
import MyButton from "./components/ui/Button";
import StateCounter from "./components/ui/StateCounter";


//parent component
function BasicComponent() {
  return <>
    <MyButton>
      PUKUL
    </MyButton>

    <MyButton>
      AYO TEKAN AKU
    </MyButton>{/*child component*/}

    <MyButton>
      KLIK
    </MyButton>

    <Button variant="warning">TEST Comp Lagi</Button>

    <StateCounter/>

  </>
}

export default BasicComponent;