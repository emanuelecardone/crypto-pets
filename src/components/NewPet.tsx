import {
  Box,
  Card,
  CardContent,
  CardHeader,
  List,
  ListItem,
  SxProps,
  Theme,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { Pet } from "../types/pets";
import { relative } from "path";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { formatNumber } from "../utilities/formatNumber";

type Props = {
  pet: Pet | null;
  isZoo: boolean;
  sx?: SxProps<Theme>;
  listItemsSx?: SxProps<Theme>;
  isUnlocked?: boolean;
};

const NewPet = ({
  pet,
  isZoo,
  sx,
  listItemsSx = { textTransform: "capitalize" },
  isUnlocked = true,
}: Props) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.only("xs"));
  const { t } = useTranslation();
  return pet ? (
    <Card
      className="album-card"
      sx={{
        background:
          pet.rarity == "common"
            ? "linear-gradient(145deg, #f8fafc 0%, #e2e8f0 100%)"
            : pet.rarity == "uncommon"
              ? "linear-gradient(145deg, #22c55e 0%, #15803d 100%)"
              : pet.rarity == "rare"
                ? "linear-gradient(145deg, #60a5fa 0%, #1d4ed8 100%)"
                : pet.rarity == "epic"
                  ? "linear-gradient(145deg, #a78bfa 0%, #6d28d9 100%)"
                  : pet.rarity == "legendary"
                    ? "linear-gradient(145deg, #fbbf24 0%, #d97706 100%)"
                    : pet.rarity == "mythic"
                      ? "linear-gradient(145deg, #f472b6 0%, #be185d 100%)"
                      : "linear-gradient(145deg, #67e8f9 0%, #2563eb 55%, #312e81 100%)",
        border: "1px solid rgba(255,255,255,0.42)",
        color: pet.rarity == "common" ? "#172033" : "#ffffff",
        cursor: "pointer",
        position: "relative",
        ...sx,
        margin: 0,
      }}
    >
      <CardHeader
        title={pet.name}
        sx={{
          backgroundColor: "black",
          color: "white",
          textAlign: "center",
          height: "20%",
          px: { xs: 0.5, md: "auto" },
        }}
      />
      <CardContent
        sx={{
          display: "flex",
          justifyContent: "space-between",
          flexDirection: "column",
          height: "80%",
          p: { xs: 1, md: 2 },
        }}
      >
        <List sx={{ padding: { xs: 0, md: 1 } }}>
          <ListItem
            sx={{
              justifyContent: "center",
              my: { xs: 0.5, md: 1 },
              ...listItemsSx,
            }}
          >
            <Typography variant="h3">{pet.emoji}</Typography>
          </ListItem>
          <ListItem sx={{ ...listItemsSx }}>
            <Typography variant="h5">
              {isMobile ? "" : t("pets.rarity") + ":"}{" "}
              {t("pets.rarities." + pet.rarity.toLowerCase())}
            </Typography>
          </ListItem>
          {isMobile ? null : (
            <ListItem sx={{ ...listItemsSx }}>
              <Typography variant="h5">
                {t("pets.value")}: {formatNumber(pet.baseValue)}
              </Typography>
            </ListItem>
          )}
          <ListItem sx={{ ...listItemsSx }}>
            <Typography variant="h5">
              {isZoo
                ? (isMobile ? "" : t("pets.currentEarnings") + ": ") +
                  formatNumber(
                    pet.mutation
                      ? pet.earnings +
                        pet.earnings * pet.mutation.bonusMultiplier
                      : pet.earnings,
                  ) +
                  "/s"
                : (isMobile ? "" : t("pets.baseEarnings") + ": ") +
                  pet.earnings +
                  "/s"}
            </Typography>
          </ListItem>
        </List>

        {pet.mutation && (
          <Box
            sx={{
              width: "100%",
              height: "10%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              background:
                "linear-gradient(25deg, #48f373 0%, #f4c3e3 25%, #4b4ef8 50%, #f8515f 75%, #e6f32f 100%);",
              border: "2px solid black",
              borderRadius: "5px",
            }}
          >
            {isZoo && (
              <Typography
                variant="h5"
                sx={{
                  color:
                    pet.mutation.type == "obsidian"
                      ? "black"
                      : pet.mutation.type == "toxic"
                        ? "lime"
                        : pet.mutation.type == "cosmic"
                          ? "lavender"
                          : pet.mutation.type == "holographic"
                            ? "cyan"
                            : "crimson",
                  textShadow: "0 0 5px #020303, 0 0 15px #171818",
                  fontWeight: "bold",
                }}
              >
                {pet.mutation
                  ? t("lab." + pet.mutation?.name.toLowerCase())
                  : "None"}
              </Typography>
            )}
          </Box>
        )}
      </CardContent>

      {/*Overlay*/}
      <Box
        sx={{
          width: "100%",
          height: "100%",
          position: "absolute",
          top: 0,
          left: 0,
          display: isUnlocked ? "none" : "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "black",
          opacity: "0.85",
          zIndex: 20000,
          color: "white",
          textAlign: "center",
        }}
      >
        <Typography variant="h4">{t("pets.notObtained")}</Typography>
      </Box>
    </Card>
  ) : (
    <Typography variant="h4">Loading...</Typography>
  );
};

export default NewPet;
