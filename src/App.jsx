import ProductCard from "./comps/productCard/productCard"
import NavBar from "./comps/navBar/navBar"
import { createUseStyles } from "react-jss"

const useStyle = createUseStyles({
  '@global': {
    '@font-face': [
      {
        fontFamily: 'Kapakana',
        src: 'url("/fonts/Kapakana.ttf") format("truetype")',
        fontWeight: "100 900",
        fontStyle: 'normal'
      },
      {
        fontFamily: 'PlayfairDisplay',
        src: 'url("/fonts/PlayfairDisplay.ttf") format("truetype")',
        fontWeight: "100 900",
        fontStyle: 'normal'
      },
      {
        fontFamily: 'PlayfairDisplay',
        src: 'url("/fonts/PlayfairDisplay-Italic.ttf") format("truetype")',
        fontWeight: "100 900",
        fontStyle: 'italic'
      },
      {
        fontFamily: 'UbuntuMono',
        src: 'url("/fonts/UbuntuMono-Regular.ttf") format("truetype")',
        fontWeight: 'normal',
        fontStyle: 'normal'
      },
      {
        fontFamily: 'UbuntuMono',
        src: 'url("/fonts/UbuntuMono-Bold.ttf") format("truetype")',
        fontWeight: 'bold',
        fontStyle: 'normal'
      },
      {
        fontFamily: 'UbuntuMono',
        src: 'url("/fonts/UbuntuMono-Italic.ttf") format("truetype")',
        fontWeight: 'normal',
        fontStyle: 'italic'
      },
      {
        fontFamily: 'UbuntuMono',
        src: 'url("/fonts/UbuntuMono-BoldItalic.ttf") format("truetype")',
        fontWeight: 'bold',
        fontStyle: 'italic'
      },
      {
        fontFamily: 'LobsterTwo',
        src: 'url("/fonts/LobsterTwo-Regular.ttf") format("truetype")',
        fontWeight: 'normal',
        fontStyle: 'normal'
      },
      {
        fontFamily: 'LobsterTwo',
        src: 'url("/fonts/LobsterTwo-Bold.ttf") format("truetype")',
        fontWeight: 'bold',
        fontStyle: 'normal'
      },
      {
        fontFamily: 'LobsterTwo',
        src: 'url("/fonts/LobsterTwo-Italic.ttf") format("truetype")',
        fontWeight: 'normal',
        fontStyle: 'italic'
      },
      {
        fontFamily: 'LobsterTwo',
        src: 'url("/fonts/LobsterTwo-BoldItalic.ttf") format("truetype")',
        fontWeight: 'bold',
        fontStyle: 'italic'
      },
    ],
    body: {
      backgroundColor: "black",
      margin: '0px'
    },
  }
})

function App()
{
  useStyle()

  return <>
    <NavBar/>
    <ProductCard name="t-shirt" description="a well fit and stylish t-shirt for you. a well fit and stylish t-shirt for you. a well fit and stylish t-shirt for you." price="$9999" stocks={1234} images={["tshirt-1.png", "tshirt-2.png"]} />
  </>
}

export default App
