import { Box, Typography } from "@mui/material";
import "./boxcell.css";
import { useApp } from "../context/AppContext";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { spaceCells } from "../data/spaceCells";
import { useTranslation } from "react-i18next";

type Props = {
  cellIndex: number;
  alienDialogDisplay: string;
  guardianDialogDisplay: string;
};

const SpaceBoxCell = ({
  cellIndex,
  alienDialogDisplay,
  guardianDialogDisplay,
}: Props) => {
  const {
    userSpacePosition,
    currentGoldSpawns,
    userCharacter,
    alienPosition,
    guardianPosition,
    alienRelicFound,
  } = useApp();

  const { t } = useTranslation();
  const [userIcon, setUserIcon] = useState<string>("none");
  const [alienIcon, setAlienIcon] = useState<string>("none");
  const [guardianIcon, setGuardianIcon] = useState<string>("none");
  const [relicIcon, setRelicIcon] = useState<string>("none");
  const [goldIcon, setGoldIcon] = useState<string>("none");

  useEffect(() => {
    if (userSpacePosition == cellIndex) {
      setUserIcon("block");
    } else {
      setUserIcon("none");
    }
  }, [userSpacePosition]);
  useEffect(() => {
    if (alienPosition == cellIndex) {
      setAlienIcon("block");
    } else {
      setAlienIcon("none");
    }
  }, [alienPosition]);
  useEffect(() => {
    if (guardianPosition == cellIndex) {
      setGuardianIcon("block");
    } else {
      setGuardianIcon("none");
    }
  }, [guardianPosition]);
  useEffect(() => {
    if (cellIndex == spaceCells.buildings.relic.position) {
      if (alienRelicFound) {
        setRelicIcon("none");
      } else {
        setRelicIcon("block");
      }
    } else {
      setRelicIcon("none");
    }
  }, [alienRelicFound]);

  const {
    buildings: { hatchery, rebirth },
    paths: { route, cave },
    legend: {
      colors: { cellsIndex },
      texts: { textsContent, textsIndex },
    },
    teleports: { exitCave, enterCave },
  } = spaceCells;
  const backgroundColor =
    cellIndex == hatchery ||
    (cellsIndex.includes(cellIndex) && cellsIndex.indexOf(cellIndex) == 0)
      ? "#d97706"
      : route.includes(cellIndex)
        ? "#64748b"
        : cave.includes(cellIndex) ||
            (cellsIndex.includes(cellIndex) &&
              cellsIndex.indexOf(cellIndex) == 1)
          ? "#334155"
          : exitCave.includes(cellIndex) ||
              enterCave.includes(cellIndex) ||
              (cellsIndex.includes(cellIndex) &&
                cellsIndex.indexOf(cellIndex) == 2)
            ? "#22c55e"
            : cellIndex == rebirth ||
                (cellsIndex.includes(cellIndex) &&
                  cellsIndex.indexOf(cellIndex) == 3)
              ? "#c026d3"
              : "rgba(30,41,59,0.18)";

  const legendContent =
    textsIndex.includes(cellIndex) && textsIndex.indexOf(cellIndex) == 0
      ? textsContent[0]
      : textsIndex.includes(cellIndex) && textsIndex.indexOf(cellIndex) == 1
        ? textsContent[1]
        : textsIndex.includes(cellIndex) && textsIndex.indexOf(cellIndex) == 2
          ? textsContent[2]
          : textsIndex.includes(cellIndex) && textsIndex.indexOf(cellIndex) == 3
            ? textsContent[3]
            : "";
  return (
    <Box className="boxcell" sx={{ backgroundColor: backgroundColor }}>
      {/*<Box sx={{ position: "absolute", top: 0, right: 0, zIndex: 2500 }}>
        {cellIndex}
      </Box>*/}
      {/**/}
      <Box
        sx={{
          width: "100%",
          height: "100%",
          position: "absolute",
          zIndex: 2000,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Typography
          variant="caption"
          sx={{ display: userIcon, fontSize: "25px", zIndex: 2000 }}
        >
          {userCharacter}
        </Typography>
        {cellIndex == spaceCells.triggers.alienTalking + 1 && (
          <Box
            sx={{
              display: alienDialogDisplay,
              position: "absolute",
              top: { xs: "-100px", md: "-250%" },
              right: { xs: "10px", md: 0 },
              width: { xs: "200px", md: "350%" },
              height: { xs: "100px", md: "250%" },
              backgroundColor: "background.paper",
              border: "1px solid",
              borderColor: "divider",
              p: 1,
              zIndex: 50000,
              borderRadius: "12px",
              overflowY: "hidden",
            }}
          >
            <Typography variant="body1" sx={{ textAlign: "center" }}>
              {t("space.alienDialog")}
            </Typography>
          </Box>
        )}
        {cellIndex == spaceCells.triggers.guardianTalking + 1 && (
          <Box
            sx={{
              display: guardianDialogDisplay,
              position: "absolute",
              top: { xs: "-70px", md: "-250%" },
              right: { xs: "10px", md: 0 },
              width: { xs: "200px", md: "350%" },
              height: { xs: "60px", md: "250%" },
              backgroundColor: "background.paper",
              border: "1px solid",
              borderColor: "divider",
              p: 1,
              zIndex: 50000,
              borderRadius: "12px",
              overflowY: "hidden",
            }}
          >
            <Typography variant="body1" sx={{ textAlign: "center" }}>
              {t("space.guardianDialog")}
            </Typography>
          </Box>
        )}
        <Typography
          variant="caption"
          sx={{
            display: alienIcon,
            fontSize: "25px",
            zIndex: 2000,
            position: "relative",
          }}
        >
          {spaceCells.buildings.alien.icon}
        </Typography>
        <Typography
          variant="caption"
          sx={{
            display: guardianIcon,
            fontSize: "25px",
            zIndex: 2000,
            position: "relative",
          }}
        >
          {spaceCells.buildings.guardian.icon}
        </Typography>
        <Typography
          variant="caption"
          sx={{ display: relicIcon, fontSize: "25px", zIndex: 2000 }}
        >
          {spaceCells.buildings.relic.icon}
        </Typography>
      </Box>
      <Typography
        sx={{
          display: goldIcon,
          fontSize: "25px",
          margin: 0,
        }}
      >
        💰
      </Typography>
      <Typography
        variant="body2"
        sx={{
          display: legendContent !== "" ? "block" : "none",
          textAlign: "left",
          fontWeight: "bold",

          position: "absolute",
          left: { xs: "1px", md: "22px" },
          top: "50%",
          transform: "translateY(-50%)",

          whiteSpace: "nowrap",
          zIndex: 2500,
          width: "max-content",
        }}
      >
        {t("space.legend." + legendContent.toLowerCase())}
      </Typography>
    </Box>
  );
};

export default SpaceBoxCell;
