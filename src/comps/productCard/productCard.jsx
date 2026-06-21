import { useState } from "react";
import { createUseStyles } from "react-jss";
import { LeftArrowIcon, RightArrowIcon } from "../../svg/icons";

const useStyle = createUseStyles({
  card: {
    position: "relative",
    width: "300px",
    height: "450px",
    borderRadius: "12px",
    overflow: "hidden",

    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-end",
  },
  imageLayer: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    zIndex: 1,
    '& img': {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      transition: "opacity 0.3s ease-in-out",
    }
  },
  textGradientOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "100%",
    height: "60%",
    background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 100%)",
    zIndex: 2,
    pointerEvents: "none",
  },
  content: {
    position: "relative",
    zIndex: 3,
    padding: "20px",
    textAlign: "left",
    pointerEvents: "none",
  },
  name: {
    color: "white",
    fontFamily: 'Kapakana',
    fontSize: '3rem',
    fontWeight: 500,
    margin: "0 0 2px 0",
  },
  description: {
    color: "#e0e0e0",
    fontFamily: 'LobsterTwo',
    fontSize: '0.8rem',
    fontWeight: 'normal',
    margin: "0 0 20px 0",

    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  detailsRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: {
    color: "white",
    fontFamily: 'PlayfairDisplay',
    fontWeight: "normal",
    fontSize: "1.5rem",
    margin: 0,
  },
  stocks: {
    color: "#e0e0e0",
    fontFamily: 'UbuntuMono',
    fontWeight: "normal",
    fontSize: "0.85rem",
    margin: 0,
  },
  outOfStockBadge: {
    position: "absolute",
    top: "16px",
    left: "16px",
    backgroundColor: "rgba(220, 38, 38, 0.9)",
    color: "white",
    padding: "6px 12px",
    borderRadius: "4px",

    fontFamily: 'PlayfairDisplay',
    fontWeight: "bold",
    fontSize: "0.8rem",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    zIndex: 6,
  },

  navButton: {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    width: "64px",
    height: "64px",
    border: "none",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
    zIndex: 5,
    color: "white",
    background: "radial-gradient(circle, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0) 70%)",
    transition: "opacity 0.2s ease, transform 0.2s ease",
    opacity: 0.5,
    '&:hover': {
      opacity: 1,
      transform: "translateY(-50%) scale(1.05)",
    }
  },
  leftBtn: {
    left: "0px",
  },
  rightBtn: {
    right: "0px",
  },
  icon: {
    width: "48px",
    height: "48px",
    fill: "currentColor",
  }
});

function ProductCard({ name, description, images, price, stocks })
{
  const classes = useStyle();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const isOutOfStock = stocks !== undefined && stocks === 0;
  const hasMultipleImages = images && images.length > 1;

  const handlePrevImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const handleNextImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <div className={classes.card}>
      {isOutOfStock && <div className={classes.outOfStockBadge}>Out of Stock</div>}
      {hasMultipleImages && (
        <>
          <button className={`${classes.navButton} ${classes.leftBtn}`} onClick={handlePrevImage}>
            <LeftArrowIcon className={classes.icon} />
          </button>
          <button className={`${classes.navButton} ${classes.rightBtn}`} onClick={handleNextImage}>
            <RightArrowIcon className={classes.icon} />
          </button>
        </>
      )}

      <div className={classes.imageLayer}>
        {images && images.length > 0 ? (
          <img src={images[currentImageIndex]} alt={name} />
        ) : (
          <div style={{ width: '100%', height: '100%', backgroundColor: '#222' }} />
        )}
      </div>

      <div className={classes.textGradientOverlay}></div>

      <div className={classes.content}>
        <p className={classes.name}>{name}</p>
        <p className={classes.description}>{description}</p>

        <div className={classes.detailsRow}>
          {price !== undefined && <p className={classes.price}>{price}</p>}
          {stocks !== undefined && <p className={classes.stocks}>{stocks} left</p>}
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
