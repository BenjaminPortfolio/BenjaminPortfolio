import MapItem from "../MapItem";
import MapLoader from "../MapLoader";
import MapPortal from "../MapPortal";
// import styles from "../HomePage.module.css";
import styles from "./DesktopMap.module.css";

// Single-instance loaders/switches — hoisted to module scope so memo (where used)
// and prop-diffing don't see a "new" position on every unrelated re-render.
const LOADER_POSITION = {
  top: "621px",
  right: "383px",
  transform: "scale(0.5)",
  transformOrigin: "right top",
};
const PORTAL_POSITION = {
  top: "108px",
  right: "457px",
  transform: "scale(0.5)",
  transformOrigin: "right top",
};
function DesktopMap({ mapItems, handleClick }) {
  return (
    <div className={styles.page}>
      {/* Snow map background */}
      <div className={styles.mapContainer}>
        {/* Bouncing loader — floats above the map (desktop placement) */}
        <MapLoader position={LOADER_POSITION} />
        {/* Server loader — floats on the right side of the map (desktop) */}
        <MapPortal position={PORTAL_POSITION} />
        <img
          // src="/assets/home/map_bg.png"
          src="/assets/home/empty_map_bg1.webp"
          alt="Portfolio Map"
          className={styles.mapBg}
          draggable={false}
          width="1920"
          height="1080"
          loading="eager"
          fetchpriority="high"
        />

        {/* Render trees behind the house */}
        {/* {treePositions.filter((tree) => tree.zIndex < 10).map((tree, idx) => (
          <img
            key={`tree-back-${idx}`}
            src="/assets/home/single_tree.svg"
            alt="Tree"
            style={{
              position: "absolute",
              top: tree.top,
              left: tree.left,
              width: tree.width,
              height: "auto",
              zIndex: tree.zIndex,
              pointerEvents: "none",
            }}
            draggable={false}
          />
        ))} */}

        {/* Render trees in front of the house */}
        {/* {treePositions.filter((tree) => tree.zIndex > 10).map((tree, idx) => (
          <img
            key={`tree-front-${idx}`}
            src="/assets/home/single_tree.svg"
            alt="Tree"
            style={{
              position: "absolute",
              top: tree.top,
              left: tree.left,
              width: tree.width,
              height: "auto",
              zIndex: tree.zIndex,
              pointerEvents: "none",
            }}
            draggable={false}
          />
        ))} */}

        {/* Render all map items */}
        {mapItems.map((item) => {
          return (
            <MapItem
              key={item.id}
              label={item.label}
              clip={item.clip}
              videoSrc={item.videoSrc}
              imageSrc={item.imageSrc}
              style={item.desktop.position}
              tagPosition={item.desktop.tagPosition}
              mediaOffsetY={item.desktop.mediaOffsetY}
              onClick={() => handleClick(item.id)}
              disabled={item.disabled}
            />
          );
        })}
      </div>
    </div>
  );
}

export default DesktopMap;
