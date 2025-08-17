import React, { useState } from 'react';
import { Box, Grid, Card, CardContent, Typography, Select, MenuItem } from '@mui/material';
import { useTheme } from '@mui/material/styles';

const LandingPage = () => {
  const theme = useTheme();
  // Données factices (remplacez par des données réelles via API ou state)
  const portfolioValue = 150000; // Valeur totale du portefeuille en €
  const ytdVariation = 12.5; // Variation YTD en % (positif)
  const dailyVariation = -250; // Variation journalière en € (négatif)
  const cac40Daily = 1.2; // Comparaison CAC 40 daily en %
  const oneYearYield = 15.3; // Rendement 1Y en % (positif)
  const sp500Ytd = 10.8; // Comparaison SP 500 YTD en %
  const annualVariation = 8.7; // Variation annuelle en %
  const comparisons = [
    { label: 'CAC40', value: 7.5 },
    { label: 'Eurostoxx 50', value: 6.2 },
    { label: 'SP500', value: 9.1 },
    { label: 'MSCI World', value: 8.0 },
  ];

  const [selectedComparison, setSelectedComparison] = useState(comparisons[0]);

  return (
    <Box sx={{ p: 3 }}>
      <Grid container spacing={2} justifyContent="flex-start"> {/* Alignement à gauche */}
        {/* Card 1: Valeur totale du portefeuille avec variation YTD */}
        <Grid item xs={3}>
          <Card>
            <CardContent>
              <Typography
                variant="subtitle1"
                align="center"
                color={theme.palette.card.title}
                sx={{ fontWeight: 500 }}
              >
                Valeur Totale
              </Typography>
              <Typography
                variant="h6"
                align="center"
                color={theme.palette.card.value}
                sx={{ fontWeight: 'bold' }}
              >
                {portfolioValue.toLocaleString()} €
              </Typography>
              <Typography
                variant="subtitle1"
                align="center"
                color={ytdVariation >= 0 ? theme.palette.card.variationPositive : theme.palette.card.variationNegative}
                sx={{ fontWeight: 500 }}
              >
                YTD: {ytdVariation >= 0 ? `+${ytdVariation}%` : `${ytdVariation}%`}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Card 2: Variation journalière avec comparaison CAC 40 */}
        <Grid item xs={3}>
          <Card>
            <CardContent>
              <Typography
                variant="subtitle1"
                align="center"
                color={theme.palette.card.title}
                sx={{ fontWeight: 500 }}
              >
                Variation Journalière
              </Typography>
              <Typography
                variant="h6"
                align="center"
                color={theme.palette.card.value}
                sx={{ fontWeight: 'bold' }}
              >
                {dailyVariation >= 0 ? `+${dailyVariation}` : dailyVariation} €
              </Typography>
              <Typography
                variant="subtitle1"
                align="center"
                color={cac40Daily >= 0 ? theme.palette.card.variationPositive : theme.palette.card.variationNegative}
                sx={{ fontWeight: 500 }}
              >
                vs CAC 40: {cac40Daily >= 0 ? `+${cac40Daily}%` : `${cac40Daily}%`}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Card 3: Rendement 1Y avec comparaison SP 500 YTD */}
        <Grid item xs={3}>
          <Card>
            <CardContent>
              <Typography
                variant="subtitle1"
                align="center"
                color={theme.palette.card.title}
                sx={{ fontWeight: 500 }}
              >
                Rendement 1Y
              </Typography>
              <Typography
                variant="h6"
                align="center"
                color={theme.palette.card.value}
                sx={{ fontWeight: 'bold' }}
              >
                {oneYearYield}%
              </Typography>
              <Typography
                variant="subtitle1"
                align="center"
                color={sp500Ytd >= 0 ? theme.palette.card.variationPositive : theme.palette.card.variationNegative}
                sx={{ fontWeight: 500 }}
              >
                vs SP 500 YTD: {sp500Ytd >= 0 ? `+${sp500Ytd}%` : `${sp500Ytd}%`}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Card 4: Variation annuelle avec liste déroulante */}
        <Grid item xs={3}>
          <Card>
            <CardContent>
              <Typography
                variant="subtitle1"
                align="center"
                color={theme.palette.card.title}
                sx={{ fontWeight: 500 }}
              >
                Variation Annuelle
              </Typography>
              <Typography
                variant="h6"
                align="center"
                color={theme.palette.card.value}
                sx={{ fontWeight: 'bold' }}
              >
                {annualVariation}%
              </Typography>
              <Typography variant="subtitle1" align="center" sx={{ fontWeight: 500 }}>
                vs{' '}
                <Select
                  value={selectedComparison}
                  onChange={(e) => setSelectedComparison(e.target.value)}
                  sx={{ color: selectedComparison.value >= annualVariation ? theme.palette.card.variationNegative : theme.palette.card.variationPositive }}
                  renderValue={(value) => `${value.label}: ${value.value >= annualVariation ? `-${Math.abs(value.value - annualVariation).toFixed(1)}%` : `+${Math.abs(value.value - annualVariation).toFixed(1)}%`}`}
                >
                  {comparisons.map((comp) => (
                    <MenuItem key={comp.label} value={comp}>
                      {comp.label}: {comp.value}%
                    </MenuItem>
                  ))}
                </Select>
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default LandingPage;