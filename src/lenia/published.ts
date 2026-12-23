// Creatures and their rules, copied from the published sources (see THIRD_PARTY_NOTICES).
// "list" is animals.json in Chakazul/Lenia; "tutorial" is the OpenLenia tutorial notebook.
// Generated from those files: the numbers are theirs, the cells are in Lenia's own run-length format.

import type { Published } from './species.ts';

export const PUBLISHED: Record<string, Published> = {
  orbium: {
    name: "Orbium unicaudatus", from: 'list', code: "O2u",
    R: 13, T: 10, functions: 'poly',
    kernels: [
      { b: '1', m: 0.15, s: 0.015, h: 1, r: 1, c0: 0, c1: 0 },
    ],
    cells: [
      "7.MD6.qL$6.pKqEqFURpApBRAqQ$5.VqTrSsBrOpXpWpTpWpUpCrQ$4.CQrQsTsWsApITNPpGqGvL$3.IpIpWrOsGsBqXpJ4.LsFrL$A.DpKpSpJpDqOqUqSqE5.ExD$qL.pBpTT2.qCrGrVrWqM5.sTpP$.pGpWpD3.qUsMtItQtJ6.tL$.uFqGH3.pXtOuR2vFsK5.sM$.tUqL4.GuNwAwVxBwNpC4.qXpA$2.uH5.vBxGyEyMyHtW4.qIpL$2.wV5.tIyG3yOxQqW2.FqHpJ$2.tUS4.rM2yOyJyOyHtVpPMpFqNV$2.HsR4.pUxAyOxLxDxEuVrMqBqGqKJ$3.sLpE3.pEuNxHwRwGvUuLsHrCqTpR$3.TrMS2.pFsLvDvPvEuPtNsGrGqIP$4.pRqRpNpFpTrNtGtVtStGsMrNqNpF$5.pMqKqLqRrIsCsLsIrTrFqJpHE$6.RpSqJqPqVqWqRqKpRXE$8.OpBpIpJpFTK!",
    ],
  },
  gyrorbium: {
    name: "Gyrorbium gyrans", from: 'list', code: "OG2g",
    R: 13, T: 10, functions: 'poly',
    kernels: [
      { b: '1', m: 0.156, s: 0.0224, h: 1, r: 1, c0: 0, c1: 0 },
    ],
    cells: [
      "10.EL2QLE$7.TpU2qHqCpXpUpNpFL$4.JrVtTuKuPuKtLrXqTqHqCpPpDG$3.qWtDqRpKqEsMuXvBtGrApXpUpSpIO$2.rQrN4.pAuAvRtTrIpUpIpKpFO$.pSsM6.tJwFuNsPsFrVpPpDL$.uFB6.tJ2yO2yLyOyDsKL$pDuC6.pFxW3yOwIwD2xPqH$rNtV5.EsMxCyIyOwXtJsMtJwFuX$sHuSV3.EpDvOwFxEwQsRqR2qHsFvWE$rQvJsWpPQpKpSqCvEvBuCpD3.BpDtGrQ$pXuKvMuPtLsWsCrIuCtBrS6.qWrQ$EsKvEwXyBwLtVrVsCrDqH6.pXrG$.qHtVxJyOwQrQpNqJpPV6.qJqE$.JsUxMyOrX10.pFqRJ$2.rQxPwIpI9.pKqJT$2.qJxEuPpKB7.qCpP$2.EvOvMpPO5.TrGqH$3.sCyOqEpIOEBOqHqEsRtG$4.xMsMqJqCpXqJqRpIqOuCtBsF$5.xPrAqTqMpSE.rSsMrLqRqHV.TpS$6.vErDE2.VpPB$7.pIrNqHpKQ!",
    ],
  },
  synorbium: {
    name: "Synorbium solidus", from: 'list', code: "O4s",
    R: 13, T: 10, functions: 'poly',
    kernels: [
      { b: '1', m: 0.122, s: 0.0106, h: 1, r: 1, c0: 0, c1: 0 },
    ],
    cells: [
      "23.OTVM.qF$18.qHK.pCpDpLpIpApJpRXqN$18.qHsGpKqGqMX4.pLsO$18.OtUsLqLqHA5.RwN$19.uEvVrJRO6.LrS$17.KpHrFwGsV.pBpS6.uC$13.AIVpDpIpPpMsXuLqIqCsHqQ6.rU$12.GpBpKpAUNE2.tCuArUtOuApO5.rI$6.pV4.GpBpAE6.rWvGtUtDwBvOG4.pQpG$6.sDrJ2.IpEpA9.vRwOtWvBxVvF4.pEpR$4.AGrFuEsKWpKpH10.uJyHvEtKwSyOtK3.pFpQ$4.DqDqOuLvPpWpMI10.GyOwUsFtFxKxErPWVpTpI$3.QpIqQqAsDwDtSN12.vNyOtWsTuVwNtXqWqBqFR$2.VpKpAUWpAsEtWG12.pNxLwGuCuFuWtVrTqTpUC$.CpKN2.TEpJuCsV13.tIvVuWtXtLsPrNqLV$.OpC3.pDrCpXsPvCsL12.qLtOtTtAsErLqNpIC$VUT4.rVsHsJwEwOX11.pQrOsCrPqVqFpGH$pLpBQ4.sGuRtNvFyOyD10.TpXqOqRqGpMTE$.uCU4.PvHwFuTwDyOvE7.BpApMpRpLpBOF$.qDpQ5.uPyKuSsPwByJrH5.RpIpANA$2.wF5.qUyOwAsGtKwMuXpQ2.LpEpAC$2.qQA5.xFxOtLtCuUvCsEqEpSpRW$3.uE5.tBxBvBtOtUtVsLrCqFV$3.MrG4.qMuRuVtStBsMrNqLpD$4.pXqKE.CpXsLtJsPrTrBqFpDB$5.pHqKpWpSqLrHrOrDqKpPTB$6.DpKpVqFqGqApMXJ$9.EHGC!",
    ],
  },
  scutium: {
    name: "Scutium solidus", from: 'list', code: "S1s",
    R: 13, T: 10, functions: 'poly',
    kernels: [
      { b: '1', m: 0.29, s: 0.045, h: 1, r: 1, c0: 0, c1: 0 },
    ],
    cells: [
      "5.pGQ$6.sUsDqRR$4.VpXrJwKvNtXrW$2.ApVrGrWsIwKyOyDwTuNO$2.qArOrIqIpPpTxH2yOyIvKqG$rVpIrNrJpH4.xP3yOvFqWA$sKvNsKqE5.pI4yOuHqPC$sNxBuMpD5.JuN3yOwXsUpN$sGxFyOT5.pCtIyF3yOuKqUH$rPwXyOxT5.qKtSxS3yOvIrQT$pQwK2yOtWXJXqHsGuWxW3yOvPsApC$.vQ3yOuVsLsGsXuMwOyK3yOvHrVpC$.rKyK3yOxEwBwCwXyE3yOxQuMrJU$.WvC5yOyM5yOwFtJqOL$2.rVwO9yOwWuMsApOC$2.pLtBwK6yOyJwQuTsQqLP$3.qHsWvEwUxTyCxRwWvRuGsNqSpA$3.HqBrUtHuGuPuLtVsXrSqIXB$4.DpDqEqW2rIqWqGpJN$6.ENTUPHA!",
    ],
  },
  paraptera: {
    name: "Paraptera arcus labens", from: 'list', code: "P4al",
    R: 13, T: 10, functions: 'poly',
    kernels: [
      { b: '1', m: 0.347, s: 0.057, h: 1, r: 1, c0: 0, c1: 0 },
    ],
    cells: [
      "10.C2DC$7.KpBpOpXqDqCpUpMpAMD$5.JpOqVrWsQtAtBsVsMrXrGqMpPTE$4.TqTsUuLvLvXwAvSvIuUuFtOsSrTqRpOPA$3.SrPuKwSyH2yOyJxRxEwPwDvNuTtUsSrMqGpCH$3.rOvFyJ6yOyMyGxXxLwRvTuQtLsEqWpRQA$2.qMuU13yOxRwNvHuCsUrOqGpCG$.JtGxX6yO2yDyL5yOyGxAvTuPtKsDqVpON$.qOvQxQyM4yOwRwBwMxLyI5yOyHxBvXuWtWsSrKqBVD$.sMvLwXyI3yOvNtJtLuLvUxGyH4yOyLxHwLvVvHuKtFrWqMpFG$VsOuHwIyF2yOwKrFqJrGsOuCvRxAxTyCyBxWwUwCvXwDwEvSuXtSsHqUpMJ$pLrCtHvUyB2yOrL.BpIqUsLtVvCvRvTvNuNtTtUuOvSwRxBwOvLuCsPrDpRN$.pXsOvKxTyOvJK3.pEqQrWsRsVsPrSqVqTrOtCvFxGyJyExEvVuJsWrKpVP$.pDsAuVxIyDrSpF4.SpQpWpQW2.JpTsAuWxX3yOxNwCuPtDrOqAQ$.MrKuDwNsUrUqMpAD10.NrLvGxV4yOxNwBuRtFrQqBR$2.qRtEqUqMrJrNqWqDpKpBMC7.rQvHxR4yOyIxAvTuPtFrRqAQ$2.pSK.RpWqUrJrNrOrHqSpRN6.sFvPxRyKyN2yOxWwXwHvOuPtGrQqAQ$7.UpPqGqRrCrHrEqKpFH3.pXtXwRxSxUxOxHwUwAvUwBwDvRuRtGrPpXP$10.FUpOqMrCrAqKpVpNqTuTxPyJxPwGvDuLtMtJuDvIwKwRwBuTtFrOpVM$13.QpUqSrFrMsEwO3yOwQtKrUqOqIrBsLuOwRxSxKwHuUtDrLpRH$15.SpOqEuTxUyI2yOuPpW3.pDrHuDxF2yOxUwHuRtArDpHB$17.rCuWvRwXyHyGrT5.qOuFxT3yOxUwDuJsOqPS$17.rTsMtSvLxMvBpW5.qNuRxN4yOxKvQtVrWpSD$16.FpIqLsDuGtVrOqMG4.rAuKxF4yOyMwQuXtBqTQ$18.TqUrFpHqXrDpD4.qWuAwNyD4yOxLvUuBrTpI$19.K2.qArFqJN3.qNtHvJwXyC3yOyDwQuXsQpXD$22.TqLrBqDM2.pWsDtUvHwPxTyM2yOxLvTtKqNH$23.pCqQrDqBI.VqPsCtMuVwKxV2yOyHwPuArAM$24.pJrDrFpH2.VqHrQtFvExI3yOxJuMrEO$24.DqGrPqIF2.KpXrWuLxJ3yOxXuPrDM$25.pIrJrDV3.NrEvAyL3yOyGuLqSH$25.JqQrNqCJ2.FsQxX4yOxVtTqCB$26.pQrHrFpWUJrWyI5yOwTsOpE$26.KqIrMrNrDtN7yOuXqWF$27.pAqPrTuF7yOwQsMpA$28.pCrNxMxSxTxRxPxSyCxGtIpQ$29.uHvD3vJvOwFwOtFpQ$28.qDsBsIsKsLsStMuPrXV$28.WpHpKpLpRqKrQqA$33.L!",
    ],
  },
  gyropteron: {
    name: "Gyropteron cavus", from: 'list', code: "PG1c",
    R: 13, T: 10, functions: 'poly',
    kernels: [
      { b: '1', m: 0.25, s: 0.04, h: 1, r: 1, c0: 0, c1: 0 },
    ],
    cells: [
      "10.BOpA2pIpDL$9.JpApSqJqWrAqWqEpIB$7.pNrN2sHsCsFsHsMsHrNqWpNE$5.uK6yOwQuXuAtLsUsCrApN$3.rIyD2yO2xW5yOxHvMuFtBrXqMpA$2.rQxMyIuIpI2.qTwX5yOwLuNsWrIpP$.pPvMwLtGpK4.sKxM5yOwIuIsMqJO$.sPvBuPrIB4.qEwQyG4yOyGvRtQrGpD$pDsW2uPqT5.qCvGxH5yOwQuNsCpK$pXsUuSvRqO5.pKuIwV2yOxU2yOxEvBsPpN$qCsFuUxMtQ5.BtGwQ3yOxCxRwQvBsRpP$pPrSuCwXyD6.rIwS3yOxJ2vOuKsHpK$VrAtGvRyOV6.xE3yOwStLtTtDrGV$BqEsUuUxMrS6.wL3yOwSrQrVrLqCE$.pIsHtVwLsMpK5.sK3yOwLqCqHpUT$.JrXtGvEqTqRpF3.pFtGvWwQxPtJ2VO$2.rQsUrLEpSqOpUpNpSrQtJtGrXrLJ$2.rGsH2.TpUqWrArIrXrQpN$2.qRrI3.OpXqMqOqHO$2.pKqH5.L$3.J!",
    ],
  },
  velox: {
    name: "Gyropteron serratus velox", from: 'list', code: "2PG1v",
    R: 10, T: 10, functions: 'poly',
    kernels: [
      { b: '1/2,1', m: 0.24, s: 0.037, h: 1, r: 1, c0: 0, c1: 0 },
    ],
    cells: [
      "7.BQ2pDVLE$6.pAqEqOqMqHpSpITG$4.EpUrIrQrLrIrGrDqWqJpPQ$3.BqHsCsHrXrVrXsCsHsMsKrSqTpIE$3.pXsMtBsK2sCsMtJuIwXxWxMvOrVpN$2.pDsKtQsWrVrNsHuF7yOvOV$2.rGuCtQrXrDrItV6yOyIxUyBvGE$.pAtGuSsWrAqJsKyL5yOxRwSvWvRwQsR$.qOuPuUsCqCqJuUyD2xW2yOvO2tOuAtTuPuXO$.rVvMuSrDpDqMxHwX2wIxWxUvMrSqHrDrVsUuXrD$.sRwFuUqEBqCwIvR2uSwI2yOyGOQpSrAtVsC$.tGwSuXpK.VvEuKtJsWuAwFyOxP2.GpNsUsC$.tGxEvOpK2.uCtJrX2rDrLqC4.OsHrN$.sWxHwXqM2.2sPrDpPQ6.OsKqM$.rVwXyLsW3.rXqOpD7.pUsFpA$.pPvWyOwDO2.TqJpD6.JrGrD3.pI$2.tQ2yOsW4.pA5.GqTrLpI2.VpF$2.pUwVyOyDrS8.VqRrLpX2.JqJV$3.sW3yOtJLB.BGTpNqOrAqCG.pArGpUO$4.uPyL2yOwAqJ2pPpXqJqTqRpUQErGsCqMpI$4.BuIxWyI2yOwLuFsKrDqOrArVtDuAsPrGpX$6.sFwAxR2xUxRxMxEwLvRuStVsUrQpI$7.OsPvOwQwIwAvOuXuItOsUqR$10.pSrG2rXrNqMT!",
    ],
  },
  helicium: {
    name: "Helicium solidus", from: 'list', code: "H3s",
    R: 13, T: 10, functions: 'poly',
    kernels: [
      { b: '1', m: 0.35, s: 0.06, h: 1, r: 1, c0: 0, c1: 0 },
    ],
    cells: [
      "9.BG2LID$7.GXpSqIqOqMqFpRpEPE$5.DXqGrOsOtEtHtEsUsKrXrJqPpRTC$4.JpPrKtFuQvMvUvWvX2wAvVvMuRtLrUqCO$3.KqBsEuMwJxNyByI6yOyHwKuErUpRH$2.FpXsKvDxO11yOxIuLrUpRI$2.pKsBvCyE12yOwDtCqQWB9.O$.KrBuHxV4yOyM2yGyM4yOyCuRsNrLpUA9.pEqKpHF$.pKsSwO4yOyFwXwGwJxCyC8yOxOuHrPpWpARNLG2.tArSqLpKXB$.qMuI5yOwEuHtRtWuRwBxO9yOxHuMsTrVrKrBqRqKpWtFuFsSrJqOqM$.rJvO4yOxLtJrQrGrLsGtKvAwWyI7yOyGvSuAsSsBrQ2rOrNsEwNuWtJsHrVpA$BrXwK4yOvKqOpDQVpLqMrVtNvNxFyG2yOwMvGuOtQsLrGqEpLpFpIqArBrWyGwWvHuAtJrC$.sCwRyK3yOtLB5.JpNrBsOtS3.BOSMD5.QqKyCyHxAvPuTsXQ$.rSwJxVyL2yOsP25.JvQyOyGxBwEuMqC$.qXvMwVxT2yOtO26.tP2yOyBxHvQrC$.pTuFvPwNxVyOvWX14.pPpB9.tH3yOyCwHrQ$.HsNuFvBwLxXyBrEpLLB.CJXpRqFqEpOUpJvUwBuPsVrDpQL4.pCuN3yOyNwJrU$2.qNsRtIuQwHxSrVrMqVqKqJqTrPsUuKwGyG5yOyDwSuUtArMqKpTpPqDrSwO4yOvVrN$2.JrGrOsQuEvSrPrDrKrPrVsHtBuFwF9yOxQvVuHtCsIsDsRuPyH4yOuVqU$3.pUpWqQrWtJsNpApNpVqEqLqSrNtAvQ9yOyCwRvMuSuQvJxG4yOxOtMpV$4.GRpQqWsD8.pCrDtRwFyByOyHyG3yOyIxQ2xDxT5yOvLrVU$7.LpMP9.ASqJsPvN6yOyMyN5yOwPtEqEB$19.FpLrNuFxH12yOwUtUrAS$19.MqDsKvAxP10yOyDwGtTrGpE$19.GpPrOtSvRxGyFyOyLyDxTxNxKxDwLvCtDqXpEB$20.GpJqSsDtEtUuHuNuRuVuXuUuKtKrWqGUA$22.FUpNqFqUrJrVsFsHsCrJqJpFH$25.FPpBpL2pQpJUG$28.ACB!",
    ],
  },
  circium: {
    name: "Circium ventilans", from: 'list', code: "C0v",
    R: 13, T: 10, functions: 'poly',
    kernels: [
      { b: '1', m: 0.38, s: 0.07, h: 1, r: 1, c0: 0, c1: 0 },
    ],
    cells: [
      "7.LQ$4.pItDyG3yIuKqR$3.rVyI6yOyLtQ$2.rVyL9yOuF$.pIyI10yOyLrV$.tD5yOvRvExH4yOyG$.yG4yOtDqMqErXwN3yOyLpU$LyI3yOvRqMLEpPtQ4yOrD$QyI3yOvEqEE.pItJ4yOrG$.yI3yOxHrXpPpIrAvO3yOyLqE$.uK4yOwNtQtJvO4yOyGG$.qRyL11yOsW$2.tQ10yOyDL$3.uFyL7yOyDpN$4.rVyGyL2yOyLyGsWL$6.pUrDrGqEG!",
    ],
  },
  hydrogeminium: {
    name: "Hydrogeminium natans", from: 'list', code: "3GH2n",
    R: 18, T: 10, functions: 'poly',
    kernels: [
      { b: '1/2,1,2/3', m: 0.26, s: 0.036, h: 1, r: 1, c0: 0, c1: 0 },
    ],
    cells: [
      "37.BEG3JGE$35.JpApPqCqJqOqMqEpUpKpAQG$33.BVqCrLsPtLtVuCtTtJsPrVrDqJpPTB$33.pIrAsRuIvWwXxMxPxHwQvTuStTsUrSqOpFG$32.pKrXuIwFxU6yOyLxJwFvBtVsPrDpNJ$31.TsCvT11yOyIwXvTuNsWrDpKG$31.rIwA14yOxHvWuKsRqTpDB$30.rQwS16yOxHvRuArXpXL$29.tG7yOyL4yOyL6yOwXvBsWqTpDB$28.tT7yOxUwSwIwVxHxJxMxUyI4yOyIwIuArNpNG$27.sW7yOxMvOtQsPtBuIvJwAwQxPyL4yOxPvBsHpXL$26.qTyL4yOxMvMuUtTrXqCpKqErStLuSvRwVyB5yOwFtDqMQ$25.pKuPyD3yOwVpS7.pIrQtJuSwDxPyL4yOxHuCrAV$24.QrXvOyB3yOqH9.pDrLtGvBxCyL4yOyBuSrLpA$23.rItDvMxU3yOtV11.pArGtLwIyI4yOyIvBrQpD$22.BuIwSyI2yOvE14.pNrXvMyG4yOyGvBrQpD$23.tJyD2yOpU15.VrNvEyB4yOxPuKrIpA$22.pItVyL2yO16.pSsRwAyD4yOwQtLqRQ$21.rLvJxW2yOsP16.rLvExPyL4yOvMsKpXG$20.tOxJ3yOwLsMJ15.sWxC5yOyBuCrIpF$20.wDyLyOyGuCsHrLpU15.tQyB5yOwLsPqEO$19.sCwS2yOtTpDLpNqHO14.uCyL5yOuFrApDB$16.JtTwNxCyG2yOtG2.BVG13.qRwF5yOuXrQpIG$16.rL6yOxUpD15.qJvRyB5yOuNrQpF$16.tJ7yOvO15.7yOtVqOV$14.pFrX3yOuXTtT3yOG13.rQ6yOvBpF$12.uI6yOtD2.xEyOxH14.6yOvJQ$9.JqEtB8yO2.JsKqR9.pFqErNuC3yOyLyGyLsU$9.tG4yOyD.rG3yOtO8.qCqE3.qT6yOxEtLB$8.wV5yO3.wS2yOtL7.qRwQuFE2.sU5yOxMtT$7.sCyL4yOwFJ3.xUxR8.vG2yOrS2.2yOuUuXyGxEtQ$4.tTvWuFvT2yO2.vWvMpU10.rA2.sR7yOsWsCvMqO$4.vGwNwLxRyOpI2.pIxWuC9.2yOrN.J7yOqM$4.uPwXxMyIyOV2.EyOuS8.uF2yOwV2.6yOuS$4.uSuUvB2yOqEB.JE9.vG3yOrArV2yOuIuPyOwV$4.sP2vRwXyOyGqJL8.O3.yG6yOrLqMvB$3.pFtT2xM3yOsMJ7.rGtQ3.xH6yO$3.rAvM4yOwIqW8.sFwDtQ2.xE5yOrG$.pPqTsHvOyL2yOwQsKV8.pAtT2uCwDyL4yOuP$rGtBsRsUuPxHyOwSuFqWO9.rIvJyB4yOvJuCpFJ$qJtQtOtBuAuFuUuPtTrQpIGEVvTyOV3.rIxC4yOuAsPrGpPB$.rGsRrGpUqWsCsWtQtGrQqCpPqWvWyOsKB2.uI4yOtJrAV$5.pKrDsFtQvMvTuUtDrQqTsW2uIvOyI4yOuUrL$5.OrLtOvGxWyLyOwVsHpPpNyD7yOvRpI$6.sKxC2yIyLyOxWuPrIuN7yOuUqJ$5.QuNyB2yOyLyIyL7yOyIpK$5.GsUxJ2yOyGwSvWwNxW4yOyLG$6.pKuAxHxUwNuCsRtBuSxCyG2yLsK$8.qJsRsWsCrApXqCsUqWG$10.TqHqMpN$11.QqHpK!",
    ],
  },
  gyrogeminium: {
    name: "Gyrogeminium gyrans", from: 'list', code: "3GG2g",
    R: 18, T: 10, functions: 'poly',
    kernels: [
      { b: '1,1,1', m: 0.25, s: 0.034, h: 1, r: 1, c0: 0, c1: 0 },
    ],
    cells: [
      "21.2B$16.B2EG2LJGB$13.BJTpD4pFpATOJ2G2E$12.BLpApNpXqHqO2qTqMqCpP2pI2pNpKpAG$12.JVpKqCqOrGrVsK2sRsKrVrIrGrI2rNrApUQB$10.EQpKqHqWrLrVsKtBtLtQ2tVtOtBsRsUtDtJtGsHqWpSVLE$8.BQpSrDsKtLuA6uCuIuPuKuAtOtQuAuIuKuAtDsHrNqRpUVJEGJG$7.BpDqOsHtVuUvGvJvRwAvRvG2vBvJvMvEuPuFuIuP2uUuN3uIuCtLsFqRpUpXqOqTpUJ$7.QqJsHuCvGvMuUuPvJwNwS2wNwS2xCwNvRvGvJvRvWvRvGvEvTwSwVwIwDvEtOsWtOuFtTrQpA$6.BpNrQtOvEwDwAvEuSvMwQxExHxJyB3yOxP2wSxExHwXwSwVxU2yOwSwQxWxPwIwLxExJwIsUpNQOG$6.pArLtQvGwI2wXwIwAwL2wXwIwAwV3yOyLwXwSxMxRxExCyB3yOwSvJwS6yOyLtOqRqHqCpA$5.VrXuXwLxHxW2yIyBxU2yDwVuStLuIxJyOyLxPvTvOwVxCvBtTvGxW2yOwFtJtOwQ2yOyLyG3yOuPsWsMrIpD$4.pDsHvRxC2wVxPyIyOyDyByDyBwXuFsPtJxEyOyIwXvBvOxRyGsUQpNsUwLxMuXrIqHsPwSxWxJwQxH3yOwDvBuArLL$3.TrQvExExCvRuXvMwDvOuKuIvRxEwSuPsWtTxRyOyLwSuKvMxWyOuI3.qJtOsMpD2.sMvTvMuNuXxR3yOxEwDuAqE$2.EqMtQwFxPxEvMuFuIuKtBrGrAtG2wFvEtGtOxH2yOwVtDtVxJyOwS5.V4.sUtQsWtGwI4yOxUwDsCQ$2.TrXuPwIxUyGwNuX2uStJrLrAtGvJvMuSsMrQvByLyOvWpKVtBxUvG10.qE2sPtBwD5yOxWuApPE$2.pStOvTxM2yOxMuXvBwDvJtGsFtLuIuPtQrLpDpUvTyIsH4.G10.LsCsUtTwS6yOvWqTQB$2.rIvRyD3yOuFqOrXvGuXtLrQrVsRtLsPpS2.qExHsK16.qWsHtQwSyL5yOxRsKpKJ$2.tLyB3yOwQL2.sFtLqWG.pF2rXpA2.ExPyL16.VqRsKvRyByL5yOuCqMT$.EvM4yOuI3.pNqE4.pUsPqC3.wXyOvR16.pIrNuUxMyGyL4yOvOrQpI$.JwQ4yOwNV2.VT4.EtOsP3.qTyOxW16.pKsHvTxUyI5yOwNsPpU$2.wL5yOsRpAOTJ5.sCsWqC3.L17.qTuKxR7yOwXtDqC$2.wA5yOuSpI9.qTqH20.BsCwIyL7yOwStDpX$2.wV5yOtG11.V20.OtLxP8yOwFsPpK$.VyD2yOwLuXuKqH12.sPpUpKOE2B13.pUvJyG8yOvJrQT$.sHxPyLyOwFtJsRrAJ11.wQyOyGrVpXpKpFVB11.tTxW9yOuCqJE$TuPxCyB2yOvJuNuUsPJ3.B6.uN2yOtGrVrGrAqOpKE9.uI10yOxPsMpD$pNvJwVxMyGyOyIvTwVxMsMO2BLQG3.GqRwLwXtLsRsFrVrSrIqCpAOJB4.rS11yOvGqRG$GuPwLxCxUyLyGsMsUwDuPqJpDQpDpNpI3pDpPrAsKtBtDsRrV2rGrSrVrQ2rNrApPJEpS11yOwQsKpA$.tLvRwNxMyGuXsH2sKsHrQqR2pUqEqHqJqRrDrNrXsFrXrQqRpKVpKqErDrVsFsR2tLsFrXvJ10yOwXsRpP$.sUuPvRwVxRtTsK3sHsFrXrIrA2qRqWrG2rNrAqMpKB4.EpDpSqErAsWvBvTwQ9yOuNvGsCpF$.sMtOuNvMwNwLrXsCsFsCrX2rVrSrLrAqTqRqHrDuXtD10.TqWuNxE9yOrQqMqJL$.rQsWtOuFuUvOvBrG2qWqRqMqOqTqWqRqHpSV.tDrDqE11.rAvGxUyDyL2yOyLxUvMpD.B$.pIsHtBtLtTuAuKsCQpApFpIpKpI2pFVL3.qOpN12.qWtVuPuXvRvMtVqR$2.rNsKtD3tLrI2.LTpAQ22.GpKVG$2.pPrQsPtJtQtOpP3.LOG$3.qHrNsRrAqHpK$3.OqCrIpNTpKqEpU$4.JpSqRpNOLpK$5.BpApS$7.Q!",
    ],
  },
  saliens: {
    name: "Kronium saliens", from: 'list', code: "3K4s",
    R: 15, T: 10, functions: 'poly',
    kernels: [
      { b: '1/2,1/2,1', m: 0.23, s: 0.031, h: 1, r: 1, c0: 0, c1: 0 },
    ],
    cells: [
      "12.qCrVsUsRsFrDpUT$9.LrSuXxJyByI2yLyDwLuSsWrAT$8.JsPwQyD9yOwItGpX$7.BsKwNyD11yOxWtVpS$7.sHwAxU13yOxWtDL$5.pNtDvBxCyL3yOxHwIwQxU7yOwNrG$4.qHsUuFvTxU2yOvWrIpXpNrItVwS7yOtTJ$3.qOsCtJuSwN2yOrA5.pSuAwXyL5yOvRpU$2.pSrDsKtQvGxWxC5.BLpPrGuUxJ5yOwVqO$.pFqMrQsUuFvGsCL5.VpPpXqTsCvOyG4yOxCqR$.pKrAsFtOqCqOpX6.pUqE2qCpDsUwV4yOwSqC$.pNrIsU.TqTQ6.pUqMpXpDJqEvJ4yOwDpF$.pNrQ2.pIqTpA7.pAVJ.QuP4yOvJG$.pN3.TqRpX11.pAvJ4yOuI$.pS4.pUrDO10.qJyD3yOyGsP$6.TqWqE9.OuC4yOxCpX$7.pPrDpN8.vM4yOxWtO$7.JqCrGpN6.xW3yOyLxRvGpN$8.JqCrApUOGVqO3yOyGxUwXuSqR$9.JpUqRqTrDrIyBxHwVwSwLvRtDpU$10.EVpDpAvMvB2uXuStVqTG$12.pPtVtQtLtOtJrQG$11.sRsMsK2sHsFqC$8.pDqOqWrArDrGrDqWB$9.OpApIpSpUpF!",
    ],
  },
  kronium: {
    name: "Kronium solidus", from: 'list', code: "K4s",
    R: 18, T: 10, functions: 'poly',
    kernels: [
      { b: '1,1/3', m: 0.24, s: 0.029, h: 1, r: 1, c0: 0, c1: 0 },
    ],
    cells: [
      "9.GL2OGB$6.BpPrIsM2tDsPrVqTpPO$5.pKsRvRyD4yOxHvRtVrVpUE$4.qEuS10yOwFtLqRJ$3.OuF6yOyL5yOxHuCqTE$3.sFyG3yOxEuCtDtTvJxHyL3yOxHtQpX$2.pPwX3yOsC3.BqHtBvWyG3yOwIsFO$2.uP3yO7.pIsMvRyG2yOyLuFpS$.qMyI2yO9.pPtBwN3yOvWrA$.vGyOwN4.qJsHrQqEB2.qTuNyB2yOxCrSB$pPxMyOpN3.yLwSqMpUrIrA2.TsUxC2yOxRsFG$sHyGvEJ2.xWxC3.GrXL2.rQwL2yOxRsCE$sUxEtVJ.tVuXpN4.sPO2.qWwN2yOxErN$rIvRuFpFrIqRsHpU3.pDtT3.rAxP2yOvWqM$pItTuUwFqMrAsFrQpD2.yBqE3.tG3yOuApF$.tVyGwFvMtBrVrXsHtQyOsK3.ByG2yOxUrQB$.sWtVyLyOvBqTpFvJwDpD4.yB3yOuCpF$2.tBxCyOvJpDqWqM5.4yOwAqE$2.qTuUwVuAsRTB.BLsW4yOwLqM$3.rGsHvWuAsUsCsPuI4yOxHuNpX$4.2sCuIvMwSyLyOyLxWvWtJqOB$6.qJsKuKuStTsHpP$7.B!",
    ],
  },
  hexakronium: {
    name: "Hexakronium arcus", from: 'list', code: "K14a",
    R: 18, T: 10, functions: 'poly',
    kernels: [
      { b: '1,1/3', m: 0.29, s: 0.034, h: 1, r: 1, c0: 0, c1: 0 },
    ],
    cells: [
      "8.GpNqEqCpPpALG2EB$7.qRtTvEvGuPtQsUsC2rSrVrQrGqHV$6.tVyL4yOyBxJwV2wQwNwAvEuAsKqEE$5.xC13yOxUwVvMtDqJG$4.10yOxWxHxMyG3yOyIwAtLqTQ$3.2yOyBxW5yOyIuS2sPuAwIyI4yOwLuFrVpUJ$2.2yOwAuAwAyG3yOyLrI2.JqRuAxP4yOxWwIvBtLrNpUO$.wVyOwXpUqRuKyD3yOpN5.rVwDyL2yOyGvTvBvJvTvEtLrNpSG$JxUyOrA.pPuKyL2yOrS6.pUuPxPxUwFsRqTrGtLwQyDxCuUsPqJO$sUxRxHrIpUsHwV2yOwF7.JtQvGsUpD2.ErXxU2yOxWvMtDqTT$sUwSvMvGwN4yO8.rGtOpP5.sKxU4yOwFtTrLpF$rXtJvMyD4yOE4.BqCrSuKwXrA6.sHyD4yOyDwDuKsHqCJ$QrAuIvMxCyLyOpX4.pFvJvEwVyOwXpS6.tG4yOyBwI2vWvEtGrApDB$.pPqRsCuSyDvE5.yOxPvJwSyOwA7.wA2yOxPuNsHrNsUvGxCwNuFrSpPE$3.pItTyGsM4.xJyO2vB2yOqW6.tO2yOvRpP3.pXuI2yOxJuSsFpSB$3.BuAvMrN3.pDyB4yOtQ6.uN2yOxP5.LvE3yOxWvEsHpN$3.GsMtJsFT2.uN3yOxUsM6.xC3yOJ5.VwA4yOyGvGsHpN$3.GpArDsPrSqEuN3yOvGpD6.xC3yOwA6.pNxU5yOwSvEsMpUE$5.TrItBxH3yOxC7.sC4yOV6.uA3yOxRwDuKvGwFvGsUqHO$6.pAuCwSxHxWyOrLG6.4yOuC6.rN3yOuIrDpFpSsHvTxJvTtDqTT$7.rVsHtGvGsWsMqE4.O4yOyI6.sH3yOsF4.qHvO2yOwAtLqWO$9.pPrSpPrNrXqWpXqJsRyOyGyL2yO6.wAyOyDyOxC5.pPwN3yOwItLqJB$12.TqMrQsMtJwLuPvByGyO6.xWyOvOwXyOL5.qOxP4yOwFsUpK$14.EpDrV2pKtQyIpU5.sPyOuUtTyOuN6.sK5yOxWvErVT$19.uCtTpP5.2yOsP2yO7.xJ3yOyLyBwQwAuKrGO$19.qMtGqR4.2yOuF2yO7.wF2yOxPvEtOsCsUuXwAuCrDT$18.QpPsHsKqRpUqW2yOvE2yO6.GwV2yOwLqJJ2.pNtJ2wQuIrSpNB$20.pXrSsUtTyBwIrVxMyOqJ6.4yO6.sWyByOxJvBsPpU$21.VqRuKrX.rAxUyO6.4yOpS6.vB3yOxWvJsMpD$22.pK3.sRyIpX5.5yO6.pUwX4yOxHuPqW$26.uAtLpX4.uF4yO7.sUxW5yOwLsKL$25.JqJsRrDG2.G4yOpD7.vMxMxUyGyL2yOxWtLpA$26.VrNsMrLqWsF4yOtD6.LtVvOuFuCuPvRxJ2yOuKpN$27.pIrStBtTxMwFwQ2yO6.rQuPxCrGJpAqCrSuSyDyOvGqE$28.TpXtGrIrNvRyO6.uPxMyOuX4.QsMxMyOwIrDE$32.pSwQsP5.sM2yOyGsK5.rDxJyOxRsPpA$32.qMtTrA5.2yOwNuPsK5.rDyG2yOuNqM$32.BsWrA4.uAyOxEtVwIrN5.tV3yOwNsFO$33.rLrXT3.wXyOwXxJyOT4.Q4yOyItVpF$33.pKsCrNpUOuP4yOtB5.6yOuXpN$34.qHsHsUxR3yOxUsH5.7yOvGpA$35.qEwDyL2yOwD6.8yOuIB$35.pFuNxE2yO6.tD8yOrL$35.pArXvTyLuPE4.pA2yOyIwQwDwXyIyOxM$36.qEuNxWtBpUB.GrA3yOuArNrVuNyGyOqW$36.QtBrQsUsPrVsKvB3yOxHqM.pKuSyOxR$38.LqJsCtTwIxJwSxPyOxEqOErS2yO$40.pNtGtLsHsWvExPwVtVuX2yOpX$41.Q2.pXtDvWvOyD2yOtO$44.GrNsCvBwFvWuC$46.pNsFrVqE!",
    ],
  },
  octadentium: {
    name: "Octadentium rotans", from: 'list', code: "2D8r",
    R: 18, T: 10, functions: 'poly',
    kernels: [
      { b: '1,1', m: 0.27, s: 0.035, h: 1, r: 1, c0: 0, c1: 0 },
    ],
    cells: [
      "21.JqMsWuKuArL$20.pSuC4yOyIwLtO$12.rApX5.LsPxJ4yOyLwArX$10.tLxJvBrQB4.TtLyB5yOwNrQ$8.LwIyOyLxHvEsPqJJ2.qEwF6yOyGtQ$7.BuS4yOyLyGxWxUxRyB5yOxU3yOxRrA$7.qT15yOyLvRrVrX2yOxHpP2.pD2qOV$7.sU6yOuN2QrGvT5yOuNJ.ExUyOxMrApKsRvTxMwVsF$6.EsKxH3yOxWuSpK3.qTwN4yOtV3.rL3yOxUwI4yOuF$7.qJuIxU2yOyLwIrN3.JuI3yOyLtD3.qTxW9yOsP$7.GqJ4yOyLvOpX3.sH3yOyGsF3.sKyD9yOyD$8.uF5yOyLuPE2.pUwV2yOwXqJ2.pFvM5yOyI3yOyDwIrG$7.rQyI6yOyBsP3.QpPE4.sF5yOxMwA3yOwItDrI$6.sKyD2yOyG5yOvB10.tL4yOxHtLrDvEyOyLuApI$2.sKrArIuFyGyOuIrLrNtVxM3yO11.V3yOwSsFB.pIyOyIrN$.qEwAvOwQyLyOwIB2.GqRuFuS14.xHvEqW3.ByOyGpP$.vTyIyL3yOQ5.B16.E4.pNyOyGJ$.5yOwSqH26.pAtQyOyLG$E5yOxCuXtTsWrXqO19.GpXrXuSyG2yOqJE$BxM4yO4yIyGxPuU18.tTxU5yOvJrSrDpA$.uI11yO17.E8yOwQwAtBG$.qTwFxRxW8yO18.10yOxWqM$.GrLtLtQ7yOuU18.xU10yOtJ$2.GpApDuP3yOwLuKsFpD18.sFuKvJwAwLwXxW4yOvO$5.rS2yOuFpXE23.pFqOtDxR4yOvW$5.rDyOxHpK27.rD5yOtT$5.rQyOxE4.pPtGsW14.qRqEE4.wI2yOxWxHxJpU$5.sU2yO3.rAvMyDyOtQ12.xUyOxUtLqCQVrS2yOvT2tLuP$4.OuN2yOqHpAsFwI4yOpP10.wQ4yOwQvJwNyOyLuApF.VL$3.pSsKwQ2yOvWuFwQ5yOqR10.vM8yOtO$3.uAvTyG3yOxJyL4yOvET2.qTwSyOyGrI3.rSxJ6yOvB$3.rXyD4yOyL4yOxRrL3.tOyL2yOxEpI3.tGxU5yOV$4.10yOwIpI3.uN4yOrI3.pDuIxW3yOwSsCT$4.rA9yOwSpA2.EvB4yOtVJ3.rIvWyD2yOyLvJqO$5.rLyG2yOwStQrNwX2yOqW2.pFvJ4yOxHrXJ2.sKxE4yOxMrL$6.pNtBuCsRqEB.vG2yOqT.rAvT6yOvRxE7yOyBqH$8.2L4.vM2yOxUvEwSyL14yOuXE$14.pNwS3yOyL4yOuPsMsCsRuCvWxP4yOpK$15.tOyD5yOwXsCG4.qJuCxCyLxWpN$15.sWxE5yOwQrVG5.rQvOrV$14.qCtVxE5yOuXqH$16.uC3yOxPtVqH$18.OTJ!",
    ],
  },
  hexadentium: {
    name: "Hexadentium scintillans", from: 'list', code: "2D6s",
    R: 18, T: 10, functions: 'poly',
    kernels: [
      { b: '1,3/4', m: 0.18, s: 0.018, h: 1, r: 1, c0: 0, c1: 0 },
    ],
    cells: [
      "15.pUsKrI$12.qExP3yOyGvEqO$11.pSuStT2.LrV2tB$11.qWtTqJ3.pDuCvRpD$11.pXtQtB4.uKyOuK3.LqErAqH$11.JrSyOxRsWVBtO2yOxWsUpArGtDuFvJvBpK$6.pI3.qEsHwX2yOxRtVqRpDrL5yOxUvOwQ2yOqE$4.qTtJtOuCvRxHyDxJvRwV2yOvBqH3.pSwS7yOyG$3.tOvBxJuPsHqEpKqJtBuXwL2yOtJ4.GsMyI6yOyLrV$2.wQwVxWyOqT4.JrIuCuU6.JsRxP6yOxUvW$.pK4yOuX6.J7.pDuA7yOxRuN$.uS4yOwVqT13.pIuU2yOxMvGuPyGyOyGuIT$.xH4yOyLvRsUqJ12.pP2vJsKqE2.qWwItDG$.wX6yOxJvB14.V4.qCvGrI$EuUwQyD5yOyI19.rGvRpA$.sCuPxM5yOwD18.BuXwN$.pArDwN2yOwQuFsHpS17.LsPyOqH$3.J2yOtBpPE16.VsCuU2yO$4.xEyOqC18.uAwQwDyIvMpAVE$4.tQyOJ18.2yOyGyOwLsUsFqTB$4.tTyO19.yG3yOxWsWsRtDpA$3.EwNyOrA18.uAwVxCvMpA.qMvOpD$2.EsUyIxJpKqHsPuItL14.pPrVqW4.yO$2.rVuAtBB.rVwQ2yOvG19.pIyO$2.uIsRqC2.rSyG2yOyGqM5.TsCpS5.pF.BLpKyOvR$2.vJwLL2.sC2yOxRwIqT4.sK2yOuAqCB2.3yOuFtGyOxR$3.yOG2.pN2yOyDwFqC4.uK2yOxWtVrQsC2yOxEuXuUvEuX$3.vOyO2.rIuKwNyOyBqJ3.GuFyL6yOrV2.LpNpA$4.uIxEtQtGsFpDqMyOtL3.OuKyI5yOrV$5.pUsHrLpN2.sMwQrVB.qTwN5yOwLE$7.B4.sWuUtGsR5yOvOvGtDV$13.sPvG5yOvWuNuUsUT$13.qCtLvTxJyL3yOxEvGqW$14.pDsKvExP3yOvOpX$17.rXtQrS!",
    ],
  },
  asterium: {
    name: "Asterium rotans", from: 'list', code: "3R5r",
    R: 27, T: 10, functions: 'poly',
    kernels: [
      { b: '1,1/6,1/2', m: 0.3, s: 0.041, h: 1, r: 1, c0: 0, c1: 0 },
    ],
    cells: [
      "11.uMtHrDE9.NpNqKqVqOpQN$8.ExUyBxLwEuBrE7.GqEtHwL4yOxJtRpX$7.qT3yOyMxWwPuTsKpU5.QsAxB8yOsO$6.qJ7yOyIxPwJuTtDrNqRrEtDvXyM9yOsT$5.PwO26yOyMxLpV$5.rT27yOyIvStR$4.HvF5yOxKtNpH2.GpQsGwP8yOxUwNyN2yOyNuNqEB$4.pKyA4yOyFvBrB6.CpIuF5yOyKvDqVqD3yOuX$4.qR5yOyJwEtAqB9.uE3yOxUsL3.2yOwI$4.rT6yOyCwKvJwJtXwJyOyGuNA4.rVyOyJsH3.QyOxWH$4.sF9yOvJ4yOxUqV4.OtXyOxD4.yNyOqQ$4.rNxU6yOyBqKwA5yOuF4.qJ3yOuF3.tByOuG$4.qEvN6yO.LrQ5yOwX4.sU4yO3.rByOyC$4.T6yOsA3.pUxG3yOyK4.uJ5yO2.rA2yO$4.A6yOpJ4.BvN3yOtA3.tT5yOqPKsX2yOuW$5.6yOsD5.I4yO3.qR6yOqXxF3yOKA$4.sE3yOwC2yOwF6.5yOC2.sBxTyB2yDyOxV4yOrNqFN$4.wVyOxHrBqO2yOyNuM4.sL6yO4.UqFrWvM5yOvXuUsFK$3.A2yOqE.C4yOuG3.8yO7.yI6yOxQrP$3.tOyOuS3.5yOJ.pA8yOsD6.vH7yOwKpB$2.UxFyOqE3.5yOtLpEvF9yO6.pX8yOrR$.KtO2yOH3.5yOrSpE10yOrDpBLD3.8yOvBA$rQtHwX2yOpN2.qP4yOsLI.uC10yOxNwBtQqPJpTyK7yOyFM$vJwSyM2yOwGpMqBuTyOwEuFqE4.xH4yO2yE6yOwRqAwFwRxPyK6yOW$xQyM4yO2wDxUyOpTC5.tMxXvO5.xE5yOqAuDtKvBxL6yOU$yN9yOG6.tMwU6.qEyD4yOpOpGpHsOxL6yOB$11yO5.qXwOyNpG6.uX3yOvO3.sX6yOyA$sT10yOqO3.pRwL2yOyIpK5.sAxN2yOI3.7yOsK$DxT10yOtI.sUxA4yOwVpE4.rLxCyOqI2AV7yOyM$.qC5yOvPxH4yOyD7yOuQR3.vLyOrXrFrCsS3yOyKxGxAxKxLrE$2.qCwS3yOvRrGwI4yOwV7yOsIpCuA9yOwKtGsJtJuNuD$3.XtDwUxGuNrDpBwL3yOxHqRrVxK14yOyEsI3.pNqO$4.ApMrHrIpVLAwT3yOpU3.rXwVyN9yOwL$7.FE3.wU2yOrW4.pCuWyG7yOtT$13.wT2yOpN4.sOxK6yOqF$14.wL2yOrA2.pGuKyC5yOuUpE$14.FvP12yOsPF$15.EuKyH9yOwBpR$16.JtGxB7yOxPqW$17.pStLwMyH4yOwBqJ$17.pGsNvLxO2yOvGrEK$20.DI!",
    ],
  },
  pentafolium: {
    name: "Pentafolium scintillans", from: 'list', code: "2F5s",
    R: 28, T: 10, functions: 'poly',
    kernels: [
      { b: '1/3,1', m: 0.29, s: 0.053, h: 1, r: 1, c0: 0, c1: 0 },
    ],
    cells: [
      "20.OpFpHT$17.VqWsPtTuLuNuBtArKpJ$16.qOtSvFvQvXwDwEwBvTvJuIrIN$15.rAuWvPwGwTxD2xIxFwWwLvVvFrXU$14.rGuQvNwKxDxQyC2yGyDxUxJwRvWvDrUC$13.qWuCvAwBxAxUyIyN3yOyKyBxJwMvNuOpU$12.WrNuGvIwMxOyH6yOyLxVwWvTuStKR$10.JQpUsGuOvVxEyE8yOyGxJwEuVtIqFA$6.BWqWrSqWqQrSuGvKwUyA10yOxXwRvHtTqQpAF$5.qCsNuNuMuHuDuEuOvNwUyB11yOyMxPwDuRsKqQqJqR$3.DrLuWvJvNvMvKvJvPwIxIyH13yOyMxKvXuSuBtNuAuDsMpQ$3.rTvEvVwJwPwRwSwXxJyB6yOwJsLqQrAtPyL4yOyNxOwJvMvDvBvCvBuTrKO$2.rBvCwBwTxIxPxUyAyGyN6yOqUOGEFJWwG5yOyBxFwPwIwGwCvTvGsFN$.pFtWvVwUxPyDyJyM7yOsNREA3.ADNtQ5yOyLyAxQxJxEwSwDvIrU$.rLvIwMxMyFyN7yOyFpEIB7.BIpJ6yOyMyHyBxPwXwCvBqH$AtFvUxAxXyN7yOuURD11.FpB7yOyNyGxQwTvRsS$pEuKwExIyG7yOsSMC3.ADGHGEA3.EWxF7yOyExIwFuQpM$pTvBwIxMyI6yOtEMC3.CIRpApCpARIC3.EVwU6yOyKxRwOvIqT$pWvDwIxKyG5yOxIpLE3.DLpBpPqTrEqRpOpAKC3.GrH6yOyNxVwTvNrN$pMvAwExEyAyM4yOwCPB2.BIpBqIsKtPtXtMsFqBpAHA2.CQvV5yOyMxVwUvPrR$RuIvTwRxNyG4yOwROB2.DQpOsHuIuXuDvAuCrXpMPD2.BMvC5yOyJxQwRvNrJ$.rRvHwBwUxQyK4yORB2.FWqMtKvFsLrLsMvDtCqBUF2.BNwI4yOyMyBxIwJvHqN$.pRuPvGvWwTxV4yOpBC2.FXqTtQuQrSrDrUuQtIqHVF2.CT4yOyNyDxLwRvWuWpH$2.tGuKuWvSxByJ3yOpND2.ETqEtDvBtDsEtFuSsRpSSD2.DqM4yOyExIwPvXvHrR$3.sLtXuSwCxU3yOvJH2.CNpJrOtPuSvCuPtKrHpGLB2.IwP3yOyJxHwHvPvDuOpM$3.pPqXtJvGxE4yOP3.GUpOrIsNsWsKrDpMTF2.AT4yOxQwFvEuOuGpR$4.pGrMuQwOyK3yOpCC2.BITpGpPpTpPpFTHB2.EpO3yOyIwQvCuEsTrQ$4.WrFuMwHyE3yOuHH3.BFKPRPKFB2.ANyI3yOxSvSuFrHpX$4.pTsIuQwHyA3yOxNPC4.BCDCB4.EqB3yOyNxDvEsOpVJ$4.rKuDvDwMxX4yOrXIB11.COwF3yOyIwRuXsMpU$4.tGuPvOwUyB4yOwPqGJDB7.ADLsM4yOyEwPvDtUqU$4.rVvBwBxEyE5yOwTsTpLQMJH3GIMSsMyF4yOyBwTvLuKsI$4.rKvHwIxJyG9yOyFxQxCvUvPvHvBvLxA6yOyCxAvUuTrN$4.qWvHwJxJyF24yOyCxEwCvCqK$4.pUvAwDxEyCyN22yOyNyBxEwEvCqF$4.BsRvRwSxQyI22yOyLxVwXvXuOpD$5.qHvAwCxBxTyHyN2yOyMyJyExVxPxKxJxNxUyEyK6yOyNyExLwNvMrT$6.rQvGwEwXxOxX2yDxWxNxBwKvUvLvIvMwAwQxIxVyGyM2yNyLyDxOwTvUtRpI$6.DsAvEvXwOxA2xGxAwNvVvEuLtIsQtMuNvIwEwWxMxVyByAxSxIwRvVuNqO$8.rEuAvLvVwEwFwAvOuXuHsHqIpQqKsOuKvGvXwOwXxCxBwSwGvPuFqS$9.pGrLtDuXvCuXuQuFsGpWJ.PqNtIuMvEvPvWwAvVvOvCsRpV$11.BpEpRpPX8.pMrStMuFtQtBrVqD$26.HPL!",
    ],
  },
  hexadeca: {
    name: "Hexadecadentium rotans", from: 'list', code: "3D16s",
    R: 27, T: 10, functions: 'poly',
    kernels: [
      { b: '1,11/12,1/2', m: 0.24, s: 0.024, h: 1, r: 1, c0: 0, c1: 0 },
    ],
    cells: [
      "30.qIrTQ$27.KtLyOyNvFpO7.GpBA$26.MuT2yOyKtU7.pNvC2yOyMuO$26.qT3yOyMuB6.CsX3yOyKuXpW$26.rE4yOwFqD5.TvJ3yOxQtAA$17.sTwHsB6.pRyI4yOvUqE4.pOxB3yOxErR$16.wCyOyNvOpV5.HvH6yOwLrN2.rD4yOyAsI$15.rQ3yOyKuPpQ5.4yOvOrEsF10yOvS5.PqEqBC$15.wF5yOxDvCtXuLwM4yOvK4.qNyI8yOtK3.StQ3yOpP$14.EwQ14yOvQ5.tO3yOxVsE.qQ2yOsK2.sA4yOyMH$14.AuG6yOvMSpHrSwO3yOyHrK3.CuV3yOwF3.pQ2yOvOuSxE4yOyArI$15.qS5yOtC4.qFyE3yOxNpX2.qGxX3yOwF4.uU8yOxEpR$15.O5yOvH4.CwByOyJ2yOwXqK.tQyOxWyIyOxI4.sJ5yOxFvHyOwWR$14.qW6yOyKqX4.uGyOyJ2yOyItGpFvD4yOyC4.tX4yOyMtPqNyOxRQ$8.wOvWuGtKuFwX8yOxGN3.rI4yOuQ2.LwN3yOxP3.pKxD4yOxBqXR2yOqN$7.uM11yOxVyH2yOvQ3.BsOxIwL6.qGyOyHsR3.sT4yOyJuKVW2yOvB3.A$6.V6yOxGtRqTqOuBxT4yOyHrP18.LuV4yOvPqV.pW3yOrRpSsUvFvKrT$6.qA5yOvTrR3.AqIuT4yOsI18.DtN2yOyKuOpO2.qR9yOwW$6.pDwQ5yOwJrT4.ApVsQtGK20.HqTvUqA4.uJ10yOsW$7.qXwR5yOxStO35.pHxVyOyN8yOwF$8.pMtD5yOyHtJ34.sJyO2yJ7yOwHrW$9.pX6yOyDqH13.S5yO13.EvV9yOwCqR$9.xV7yOwG13.6yO13.pH5yOxPwQ2yOyFrA$8.vS2yOxNxQ5yO14.4yOxO13.pN3yOxOtEQ.yCyOwU$3.pF2.NvI2yOpKCMrBvFyNyOrR33.yGxPuQpA3.sXyOwC$2.wLuUtFtIwM2yO5.IqCqAA33.tCrI5.pJyOwW$.sM2yOyIyM2yOvW49.rTyOyN$.uQ6yOuD47.DqHxA2yOITpWqNpN$.sT6yOxPtRrPsBtItKpX39.qAtIvWyN4yOwAxXyOxJsL$.pIuW11yOxTU12.4yO5.4yO12.qRyJ12yOrC$2.pBrOtXwP9yO13.5yO2.vC5yO12.uB13yOwD$4.FpR5yOxNyI2yO13.2yOxE3yOtA3yOyC2yO12.qW5yOxSxE4yOyJyEyF$6.8yOpM13.5yO2.vH4yOqB13.yN2yOyGtUP.wL2yOwItVtMuP$6.2yOqPqStRxEyLsI6.3yO6.3yO5.2yOtK6.2yO6.pVwKwHrO3.sEyOwWqC$5.LyOqK3.pApK7.3yO22.3yOB6.pJqD4.tTyOrK$5.vEyO5.pL7.3yO22.3yOrO12.yOyN$4.JyKyO4.sHvKqG6.3yO22.3yO7.rTtBqOLBpKyOwX$.pUUqDuX2yO3.tTyGyOyFpO5.rDyOvI6.3yO4.yF2yOsK6.2yO6.rX3yOvTtQwOyOtT$pQwEvQwT3yOuCsDvR5yO13.5yO2.5yO14.2yOxLyD4yOX$qT6yOyMyG6yO12.sL5yOtMsD6yO13.2yOxAyK4yOuNrFpKE$WwV13yO12.xS4yOvP2.rK5yO12.vI10yOwQtJpL$.rTyF10yOxFqD13.3yO6.3yO14.vSyAyDxOxJyF6yOvDH$.DrCtTuItMtC3yOvMsCpTD45.rQyB6yOpV$3.GJCA3yOpD49.yN6yOpM$7.rF2yO49.pB2yOyLxNxOyDyI$8.2yO5.sPvMsT33.rKsQrBQ3.B2yOxNtPsHtEuUuI$7.I2yOW2.qCvQyJyOxR32.pT3yOwAsQqTrN2yOwTpK3.pV$7.sG2yOwRsOuVyA3yOvO13.yF5yO13.tR8yOxL$6.pRwN3yOyH5yOrO13.6yO14.xK7yOrI$5.rLvU9yOxXL14.4yO15.rHyF6yOQ$4.sVwS10yOtB35.tAxT5yOwRrBA$5.11yOpQ36.sIvXyD4yOyJrF$5.wS9yOyCJ4.uEyIrPE19.sLxNwStPqFD4.qUtMvKxE3yOuR$6.vK3yOxUyB4yOpP2.sJxC3yOqT19.wI3yOyNuWrFSAErBtCuIwI3yOvR$7.pSrXrWqHPuX3yOtWrVuSxX4yOqS19.uP3yOyN2yOwJ9yOsU$13.yF2yOuXvExV4yOvPS2.qBwWyOvWG4.qH2yOwFpT3.pLwR3yOyJ6yOyKyHyL2yO$13.vXyOxUuFwT5yOrA3.uA4yOtHA.tDyN3yOwAI3.qJxT7yOvRsNrPsItUvI$13.uVyOvPtAxF4yOxJL3.tQ5yOtVuCxE5yOpX4.sRyM5yOsF$13.vFyOxLuAxP4yOxJC3.rS2yOyMyOxTpV.tAxX4yOsH4.EvW4yOuHD$12.BwI2yOxSyM5yOpR3.qGyL3yOtU3.rTyB3yOwBpV3.pJvFxV3yOyIqD$12.FxJ5yOsMEwF2yOA2.qWyD3yOqH4.sXyM3yOyBvHyM8yOsO$13.tX4yOuPS2.uC2yOpBWuJyM3yOqA4.RxA14yOtF$14.qXxKxNtVpK4.vK3yOyM4yOxFpN3.pTxL3yOwEqUTpXtBwN5yOqV$16.NE5.qAxS11yOxM4yOqW5.qEvKyL2yOxD$23.AvO4yOvAT2.pPvOyN5yOsSB5.rKwEyIyF$23.QvI4yOsXB4.qLwL4yOvFT5.KsWqQ$23.rBwO4yOrF6.rJxI3yOwNpJ$23.tIxT3yOvKpF6.pJvX3yOuXN$24.qIwQxKuGpX7.qFwJ2yOwXpU$36.sRxKxNsOF!",
    ],
  },
  aerogeminium: {
    name: "Aerogeminium immotus", from: 'list', code: "3GA2i",
    R: 18, T: 10, functions: 'poly',
    kernels: [
      { b: '1,1,1', m: 0.3, s: 0.048, h: 1, r: 1, c0: 0, c1: 0 },
    ],
    cells: [
      "8.rLuCvJvOvMvBtLqM$6.rGwX9yOsR$5.sU13yOwS$4.sR17yO$3.rI19yOsH$2.pP21yOqW$2.wD22yO$.rN23yOtD$.vM12yOwVL3.tLyL5yOsW$LxW9yOxUO8.vR5yOvJ$pU9yOwN12.5yOuX$qJ9yO14.5yOO$pXyG8yO14.5yOsK$JwN8yO4.qT10.5yO$.tV7yOxR15.5yOxC$.qCyL6yOtL15.qR5yOyLuFTE$2.wQ6yOsM15.qC9yOvT$2.V6yOvR15.uU11yOpU$3.vW6yO14.G13yOtV$4.6yOvT13.pF16yOB$4.sH6yOuN12.pA4yOuSpUTrGuK8yOuP$5.yG6yOrX11.pFtOwQvTrSG6.7yOwI$6.7yOsR7.qEsRtJrNpA11.xM6yOrN$7.8yOqJV2.pAuN3yOwD13.xU6yO$8.wV16yO13.GyB5yOxW$10.pXwS12yOyL14.rI6yOrA$12.tL11yOtV15.xU6yO$13.qMxP9yOpN15.uX6yOuK$14.EVrIxP6yOL15.uS7yOpD$18.rX5yOsC15.xP7yOsM$19.rN5yO15.8yOuX$20.vT4yO15.8yOwVV$20.rD5yO13.T8yOyDpP$20.EyI4yOxJ12.vT9yOpN$22.yI5yOpX9.uU9yOxWQ$23.wI5yOvTQ4.sRyG11yOvW$24.wX6yOxRwAwFyD13yOsH$24.qT22yOwS$25.22yOqR$26.20yOsP$27.vR17yOuC$29.vW14yOuK$31.qR11yOtD$33.pNuNxM3yOyLxHuKpU$36.GpNqHpUL!",
    ],
  },
  nonabullium: {
    name: "Nonabullium tardus", from: 'list', code: "2B9t",
    R: 27, T: 10, functions: 'poly',
    kernels: [
      { b: '1,1/4', m: 0.45, s: 0.082, h: 1, r: 1, c0: 0, c1: 0 },
    ],
    cells: [
      "27.ABD2EDA$21.VqErErSsBsEsHsMsWtLuC2uOtWsNqQU$18.H19yOxGsLW$16.qK24yOuXpQ$15.xQ27yOuFpC$14.31yOrIC$13.tO32yOtHQ$13.34yOuKpE$12.pG35yOuTpJ$12.vI16yOyN19yOuOpH$12.12yOyGpR5.sTwUyM16yOuDpA$12.11yOpF8.rDyA17yOtKN$11.11yOsG10.19yOsJC$10.pT11yO11.7yOyI12yOqU$10.12yO10.uK6yOuWtPvTyH10yOxDpC$9.6yOuEA.4yOxN8.F6yO4.sRyA10yOtTA$8.sU5yO4.G5yO6.rK6yOD5.rRyF10yOqB$8.5yO6.6yOwGpDIsM7yOsO7.tKyN9yOvK$7.5yOxB5.vK17yOpB8.wK10yOpR$6.6yO6.18yO9.tMyK9yOuA$5.7yO5.qT18yO9.tHyH10yOG$4.8yOvA4.18yOtJ9.xJ11yOqC$3.32yOpU8.yI12yOtA$3.20yO6.qJvKxBxKxFwLU5.EqG14yOwI$2.18yOrL13.qMrEpKqAsPwN18yOB$2.17yO16.rJxF21yOL$2.16yO17.qByF21yOW$.uR15yOK17.D10yOxQwBxFyN8yOpF$.6yOyDpXxP6yOS19.8yOG3.sPyG8yOpI$.6yOsC.sM5yOD20.7yO6.xV7yOyLpF$.6yOsEpWrQxL3yO8.xD4yOpL8.6yOqM6.xQ7yOwAX$.7yOwIuDwJyOyHrI7.7yOpA7.6yO7.xX7yOtUQ$.8yOyHyCxTuG7.8yOxM7.5yOsV7.yM7yOsDJ$.11yOuA6.pR9yO7.5yOpG7.7yOxPrDD$B11yOwU6.10yO7.5yOrV7.7yOxLqN$Q12yO6.9yOxP6.wB6yO6.vN7yOyFqC$pA12yOpP5.9yO7.7yO6.9yOpM$L13yO5.uW8yO7.8yO4.xI9yOS$.13yOrNE.AJqR7yO7.10yOpEpDyK9yOwND$.14yOpT2pHpLpOpTqLxNyOrF9.22yOsJ$.15yOsArCqMpJF12.23yOpL$.xO9yOyIyL4yOtBrRpOB9.ArX7yOyBwPxV14yOA$2.8yOuNtCuWxO4yOtRqOD8.pN6yOxB5.yG13yO$2.8yOsKRpWtUyE4yOtEV7.pQ6yOyI6.tG12yO$2.W7yOuA2.qBwE5yOtC6.uC7yOqB6.yH11yOuI$3.yN6yOxXqP.CtW7yO4.qC8yO7.12yO$4.7yOxCrMqAtT7yOxLqJ.LwH8yOrK5.12yO$4.tK7yOyNxAyD7yOyMuTqUqVwJ9yOuP2.12yOtR$5.xS17yOwLsCpXsP21yOvUqD$6.yG16yOxXuApOItD16yOyA$7.yM16yOyEuM.NvE14yO$8.18yOtMvP13yO$9.30yOtB$10.28yO$11.vB25yOB$13.22yOvKA$14.K19yOpT$17.VsBwW10yOwXU!",
    ],
  },
  amoebium: {
    name: "Amoebium foliatus", from: 'list', code: "5Af",
    R: 36, T: 10, functions: 'poly',
    kernels: [
      { b: '1,1/12,1/12,1/12,1/4', m: 0.19, s: 0.015, h: 1, r: 1, c0: 0, c1: 0 },
    ],
    cells: [
      "29.rCtJrS$25.qXvI4yOyNrX$23.SrLwVvVM2.wCyOyBuJsUqR4.pPF$21.pMtCtUvLxVX3.L8yOsEvWsM$20.rKxL4yO4.3yOpE3.5yOpW$19.tCyMvQuD3yOuD2.tF3yO5.5yOrQ$13.qT2yOqW.sEyOqQ2.vR3yO2.yOuBGyO5.4yO.2yO$12.uW3yOyHrUyOsT4.3yO2.2yOyNyO4.4yO3.qFyO3.qV$11.tQyOsSrP2yOtMyO5.2yO4.tUyOxE3.2yO.wPyO4.4yOyHwRqDGpRpQ$11.yOvKOPxEyI.yO4.uR2yO9.rEyOpM.AyO4.6yOyCvCuKxEyD$11.yOwQ2.yOyE.yO4.3yO10.uHyOtMyGyO3.3yO3.sCyOwXsSwRyLyA$8.sApN.2yO2.2yOvHyO3.yOtN.yOsV4.rT6.sKyOwI2.tK3yO4.2yOxDyN2yO$8.vIwCvE2yOqX.sA2yOtT2.DyOuXvKyOI2.4yOD9.xB3yO4.pM5yO$7.sWuXwB3yOpE3.B4.vM2yOuI2.HyOuAHwWvL9.uS3yO4.3yOuI.tGyO$6.rEtTqCrE3yO16.yOyIrXwVyOP9.3yO4.3yO3.yO$2.pX3.vVrA2.xK2yO5.qXsL10.sI3yOsNrNxU3yO4.3yOuP3.3yO3.yO$.uBuRrW2.xUpH2.3yOpH3.uP3yO15.2yOwTyOsV4.3yO3.3yO3.yO$sWpSpWrM2.xXT2.yOvQ2yO3.yOsUsIyO16.4yO4.3yO3.uE2yOuN.sGyO$uAUGpHpVsJyGR2.yO.yOrL3.yO2.yO4.qCJ11.3yO4.3yO4.6yO$uBpOHsBqXvAtUI.CyO.yO4.yO.qEyO3.qK2yO12.2yO5.2yOG4.5yOvH$sXuCsGqHsIwRrA2.sGyD.yO4.yOpCyOF3.rW2yOuN3.3yO5.2yOqQ4.3yO4.6yO$TqC.AuCrHpL2.yOpN.yO4.yOwKyO5.2yOvO2.yNyO.tEyO4.2yOyF4.3yO4.pB5yOqM$3.NvArIpA.AyO2.yO4.yOwOxW5.wPuU3.2yO2.yO4.3yO4.3yOC4.2yO2.qRyO$3.pFqErTqCJqIyO2.yO3.yOxFvRvN11.yOCyNyO4.yOSyO4.3yOxA3.sSyOwU3.yO$3.D.rRsWrXyOsF.yOwP3.yOwFwNyO5.xF5.uX2yOA3.2yO.yO5.3yO3.3yO3.yO$5.qAvUyOyM.wVyOD3.4yO4.uU2yO5.xMsE4.yOwHyIyO5.yOxLyO3.3yOxH.2yO$5.rCvFwFqPwLyOvP5.3yO4.vS3yO4.tQ5.3yO6.yOxEyO4.5yOvV$8.vM2yO7.2yOuP4.4yOxQyI2yO5.vNyO6.yE3yO5.sXwW3yO$8.yNyOpQ2.pW5.2yO5.3yOxB3yOpJ11.xD3yOvB6.rRyN2yOT$8.yNyOpH.vC2yO5.2yO5.vFyOsUsS2yOqSTpNyJ6.vS3yOyL8.rRyJ2yOtD$8.yFyOU.3yOvG4.2yO6.4yOqN.qB3yO5.3yOtB8.sIxB3yOtR$8.xEyO2.yOqK.yO4.3yO6.2yO3.E3yO4.vN3yO4.A9yOrR$8.CyO2.xLuJ.yO4.yO.yO6.tRA4.3yO4.3yO5.9yOwSX$8.pFyO2.rFyOqByO4.yO2.yO4.rOuC5.3yO4.3yO4.8yOsH2Q$8.wJyO3.yOwIyO4.yO2.yO4.2yO5.xLyO5.yDyOvQ4.3yO3.2yO$8.2yO3.3yO5.3yO3.3yO5.wCyO5.yMyOvC3.I2yOrA3.yO$5.xEuD.yNyO3.3yO6.qN4.3yO5.2yO5.2yOwD3.3yO4.yO$4.sX2yOxH2yO3.qF3yO11.2yO4.xP2yO4.xFtK2yO3.3yO3.wN$4.6yO3.pUyODyOyM16.3yO4.yOrGyGxJ3.tO3yO.sSyO$4.6yO3.GyOyB2yOyMyL3yOuH10.3yO4.3yOrC4.5yOrA$4.yOrTtC3yO4.4yOyM3yOtLxMyO9.2yO6.2yO5.J4yOC$4.yOrPrS3yO4.NqK4.xGyO2.2yOB23.vI3yOX$4.6yO12.4yOpXG4yO4.rHrS11.qLwN3yOpR$4.uL2yOxKxIyOpF4.G12.2yO.yOyF2.pB3yO4.vFvKtCrIrKsTvJ3yOwMM$5.2vLrGtWyOuI3.3yO11.sT3yOrC2.uNyOxL2yO2.vE2yOyKxDwTxR3yOxErA$6.A.qEyDyOrE.5yO11.2yOxG3.qO3yOpQ2.xRyOuN4yOyLxMuRqT$9.wT8yOvIwR4yOK4.yIuU5.yOyA4.yHwNxA2yOxTvTvAsQpJ$10.7yO2.2yOyGxC7yOwD10.qWyOwOyAyOwSuOtPrVR$11.5yO3.pRyOtL2.qJxQ5yOyJ9.yCwHuJvFuVtOsOrFO$11.qN4yO3.sQyOwA6.AsS3yOyIwPuNrU3.2yOqSqRsBsErJqDH$13.uU3yOsMuT2yOxRvT6.PqKuN4yOxVxHyF2yOI.CMQG$16.FwDwCuGrR8.OpQqRsLvR6yO$30.LpQrLvD5yOsA$32.WsBwO3yOxKpW$33.BpJqUrLrDpH!",
    ],
  },
  trilapillium: {
    name: "Trilapillium vagus", from: 'list', code: "2L3v",
    R: 18, T: 10, functions: 'poly',
    kernels: [
      { b: '1,1/3', m: 0.31, s: 0.044, h: 1, r: 1, c0: 0, c1: 0 },
    ],
    cells: [
      "6.rXvGwXwVvGsWqRV$4.rVyG6yOyLuPrLV$3.tLyI9yOxEtGpU$2.rIyI12yOuIpU$2.yG4yOwSuUvOyL6yOuFT$.qW4yOtTpI2.qEvB6yOsK$.yD3yOvET5.sW5yOxEpA$.4yOqW7.sHxW4yOrS$pN3yOqM.JtQwQuNrLB2.tG4yOuK$sM3yO.GtTyOyDyGvTqT2.qMwX3yOwA$vB2yOxJ.TyOyIuSvJxRtG2.pXwN3yOwF$wA2yOwF2.2yOvBvRyOtB2.rNyB3yOuS$vB2yOxEBqM4yOxJqE.pFvJ4yOrS$rX3yOpK.rXyL2yOqHE.uP4yOyGB$.xW2yOtT2.EpN3.qH5yOrX$.wI3yOsM5.rS5yOtD$.pSxC3yOxJtVtOwA6yOrS$2.uPxE10yOyIpD$3.tQwIxUyL5yOyIqH$5.uPvTwNwXxCuPG!",
    ],
  },
  vagus: {
    name: "Scutium serratus vagus", from: 'list', code: "2S1v",
    R: 10, T: 10, functions: 'poly',
    kernels: [
      { b: '1/2,1', m: 0.27, s: 0.044, h: 1, r: 1, c0: 0, c1: 0 },
    ],
    cells: [
      "9.ANWSIA$9.MpRqSrAqKpJMB$6.DFOpPrItBtOtBrUqIpBH$5.pEpVqPrStKvI2wQvQuEsJqRpIL$4.PrSuKwSyI4yOxWwLuHsFqPpGF$4.qNxD9yOwWuDsDqMU$4.tM5yOyNxXxTyN2yOwVuFsFqCH$3.JwU3yOwLwDwBvKvIxJ3yOwJuBrQpG$3.uKwX2yOuDrOsBsHsIsGuFxEyKyOxQvLsXqIF$2.tDuXxIyOvW2.L.HqIsQvLxNyOyLwHtNrAR$FrLtNvOyDxS6.pMtDwHyH2yOwBtAqUU$UrJtRwFyOW6.pWtJxE2yOyLuDrFpUM$AqUtMvXrSG6.pKsTxC2yOwVrRpHMA$.qD.qBrFS6.SsLxG2yOvMqHH$3.VqRqFO5.qNwK3yOuEpQA$4.pOqKqBL3.sU5yOsPpOA$4.OpNqNqJ2pEtByOyNyM2yOvKrBpH$5.IpMqXrXxJyFxFwNwLuNsHqHTG$7.LsRvSvNvBuKI$8.sIsXtJtDU$7.NpLqPrHqA$10.D!",
    ],
  },
  fish: {
    name: "K=3 Fish", from: 'tutorial',
    R: 10, T: 5, functions: 'bell',
    kernels: [
      { b: '1,5/12,2/3', m: 0.156, s: 0.0118, h: 1, r: 1, c0: 0, c1: 0 },
      { b: '1/12,1', m: 0.193, s: 0.049, h: 1, r: 1, c0: 0, c1: 0 },
      { b: '1', m: 0.342, s: 0.0891, h: 1, r: 1, c0: 0, c1: 0 },
    ],
    cells: [
      "11.OpBJEC$8.pNrVtHsPpXqKrDqKpNC$6.rJwGqR.2pDpBTpVpQpSqMW$4.sSpQ5.2pNpQpNpBWqFqMpG$3.pB7.pSsCsNrOqPpNpQpNqPH$.pNO7.qMvPxSxAuLsXsCqUpGpVpS$.T8.4yOvRuItWrGpGpNqMC$.pQ7.wB4yOwBvPuVsCpBpSqMM$.M6.qFwT4yOxCxAwBrTpSpIqFR$.M2.E3.sFxP5yOyBwIrTqFWpVJ$OT.pVqFpBHsAxS7yOuSrGpGRqP$MpGqUsFrOsKxU8yOyGrLpQMpBqR$.qPqFsCyL6yOxCxKxXwTpI2.JqFpV$.OrBuQwVyG3yOyEsUrLrT5.HrQ$2.pIqHuFxAyLyOyJqP8.rOpL$4.rLvJyBwLrLpD7.pDqR$4.pQtWtMtJsFpVC6.sK$4.C.rLsXrLM6.rQ$5.qRrJpI7.rO$5.qHqPH6.sU$6.WqCqH2qKqH2rD!",
    ],
  },
  aquarium: {
    name: "Tessellatium gyrans", from: 'tutorial',
    R: 12, T: 2, functions: 'bell',
    kernels: [
      { b: '1', m: 0.272, s: 0.0595, h: 0.138, r: 0.91, c0: 0, c1: 0 },
      { b: '1', m: 0.349, s: 0.1585, h: 0.48, r: 0.62, c0: 0, c1: 0 },
      { b: '1,1/4', m: 0.2, s: 0.0332, h: 0.284, r: 0.5, c0: 0, c1: 0 },
      { b: '0,1', m: 0.114, s: 0.0528, h: 0.256, r: 0.97, c0: 1, c1: 1 },
      { b: '1', m: 0.447, s: 0.0777, h: 0.5, r: 0.72, c0: 1, c1: 1 },
      { b: '5/6,1', m: 0.247, s: 0.0342, h: 0.622, r: 0.8, c0: 1, c1: 1 },
      { b: '1', m: 0.21, s: 0.0617, h: 0.35, r: 0.96, c0: 2, c1: 2 },
      { b: '1', m: 0.462, s: 0.1192, h: 0.218, r: 0.56, c0: 2, c1: 2 },
      { b: '1', m: 0.446, s: 0.1793, h: 0.556, r: 0.78, c0: 2, c1: 2 },
      { b: '11/12,1', m: 0.327, s: 0.1408, h: 0.344, r: 0.79, c0: 0, c1: 1 },
      { b: '3/4,1', m: 0.476, s: 0.0995, h: 0.456, r: 0.5, c0: 0, c1: 2 },
      { b: '11/12,1', m: 0.379, s: 0.0697, h: 0.67, r: 0.72, c0: 1, c1: 0 },
      { b: '1', m: 0.262, s: 0.0877, h: 0.42, r: 0.68, c0: 1, c1: 2 },
      { b: '1/6,1,0', m: 0.412, s: 0.1101, h: 0.43, r: 0.82, c0: 2, c1: 0 },
      { b: '1', m: 0.201, s: 0.0786, h: 0.278, r: 0.82, c0: 2, c1: 1 },
    ],
    cells: [
      "14.J$9.tEyO.H2tEqWpQH$11.uIsXrGuDtJrQqWqH$6.pNrJpSuLyGrBvCuFxHyOxSwLuLsKpX$7.qPuSqRxSJqMyG4yOyGvMrLpG$7.sAwVyLwGvC7yOyBuNrV$4.JpD.vH2vWxP2yOxK6yOwOsKR$4.sPuQJ3.pDpL.MuS5yOxStWqK$4.pDrTrQqC6.uQ5yOyEtEqR$5.sFrVpV5.JsItMvCwQ2yOxPsFqK$14.J.MsSxKyOuXrQW$2.qH3.MrTuIpIEJqMrOpB.JuN2yOsPqP$3.sNtOuDwGxNyE4yOvMsUtJwO2yOxUpXO$4.qKqRrVtJvMxK9yOsKO$4.H2.pDrQuNwOxU5yOuSpN$6.OpB$7.MWM!",
      "$$15.EqWsKsPrOpV$14.rO5yOxPtMpL$12.CpSvW6yOxUrQ$14.qHxS6yOuFW$14.vW7yOvMpQ$12.CvCwTxA6yOvEpS$12.qFJpGuDyB5yOuApI$11.R3.qCuSyE3yOxNqMC$10.pIrB3.qPxN4yOsSM$10.pIrGR.sUyE4yOtJpG$8.qRwQyOyB7yOrDM$8.qWvUyOyBxF5yO$8.RvH5yOyEqP$10.sFvPxNwTvJtWsNpL!",
      "$12.JqPrVsPrVqMpDJ$9.pX7yOvWsFpN$8.pLtBwT8yOsF$8.uNwGxX8yOuS$7.EuVyJ9yOwG$7.pNtBxU9yOwIM$6.rLtWwL3yOrVuIxX4yOvEM$4.rQtJwBxK2yOvPpN.rBuAvHxCyOxStE$5.sAxC2yOyErG4.EqCtMrVpD$2.C2.RvW3yOtBH5.pVR$.pDWqHpNrJvMxX2yOyGtRpGE$OrLsXtJuDwDyB4yOuNpG$JsFvHxHyB5yOxUvEqHE2.C$.sCvHxP5yOxAtMrQqMpSR$2.rBwQ6yOvCrBE$4.qCtJwDyExUvMsFpQ$8.TRH!",
    ],
  },
  emitter: {
    name: "Smooth glider gun", from: 'tutorial',
    R: 13, T: 2, functions: 'bell', target: [false, false, true],
    kernels: [
      { b: '1', m: 0.184, s: 0.0632, h: 0.076, r: 0.56, c0: 0, c1: 0 },
      { b: '1', m: 0.1, s: 0.1511, h: 0.516, r: 0.76, c0: 0, c1: 0 },
      { b: '1', m: 0.246, s: 0.047, h: 0.554, r: 0.5, c0: 0, c1: 0 },
      { b: '1/12,1', m: 0.1, s: 0.0553, h: 0.294, r: 0.84, c0: 1, c1: 1 },
      { b: '1', m: 0.324, s: 0.0782, h: 0.594, r: 0.97, c0: 1, c1: 1 },
      { b: '5/6,1', m: 0.229, s: 0.0321, h: 0.612, r: 0.98, c0: 1, c1: 1 },
      { b: '1', m: 0.29, s: 0.0713, h: 0.396, r: 0.87, c0: 2, c1: 2 },
      { b: '1', m: 0.484, s: 0.1343, h: 0.244, r: 0.96, c0: 2, c1: 2 },
      { b: '1', m: 0.592, s: 0.1807, h: 0.562, r: 0.93, c0: 2, c1: 2 },
      { b: '1', m: 0.398, s: 0.1411, h: 0.36, r: 0.89, c0: 0, c1: 1 },
      { b: '1', m: 0.388, s: 0.1144, h: 0.192, r: 0.67, c0: 0, c1: 2 },
      { b: '1,11/12,0', m: 0.312, s: 0.0697, h: 0.462, r: 0.58, c0: 1, c1: 0 },
      { b: '1', m: 0.327, s: 0.1036, h: 0.608, r: 1, c0: 1, c1: 2 },
      { b: '1', m: 0.471, s: 0.1176, h: 0.394, r: 0.8, c0: 2, c1: 0 },
      { b: '1,1/12', m: 0.1, s: 0.0573, h: 0.14, r: 0.62, c0: 2, c1: 1 },
    ],
    cells: [
      "$12.pNtBpX$11.uL2yO$8.pGuI4yO5.pXuLpD$5.rT5.3yOvPsF3.xPyOuLqR$4.rOwBpB5.yEyOyEwTxHvPxC2yOxFsPM$3.pGtExKpQ5.tMyE8yOtHH$3.uDwQyOvJ6.rVrOO.tE4yOuAC$2.pQpSpQtOuQwQvMpQ9.tMsSRrVM$6.pL3yOsN2.rQH5.H2.T$7.6yOqH7.R.pV$2.qP4.C2yOwOsFqP8.rGtOtB$2.uQ5.sFyOpLpVpS5.R.sU2yOxXqK$2.yGyO5.yOpXpIW4.xPyOyG3yOyLuL$.qH3yOuD3.uS2pB5.xS2vRxH2yOqUrTpD$.5yOwG.OrO9.rBvJ2yO2.pD$.sC.wG2yOxH13.uIyOwQ.CE$4.uFxAtM13.tTyOuNMqF$4.sSxCyO5.tBxU6.xSyOvUrVpB$5.vWyOrL4.2yOqH4.rB2yOtEpV$5.xH2yOqU3.uLyOtRqU2.sA2yOuIqME$2.sN.yB3yOpG3.uXyOwVvWwGxN2yOuVqUpL$3.yG4yO2.RsN7yOuDqUpS$3.WtBxF2yO4.3yOwOrLrBtErDpG$4.pLqHqFpXpG2.sSyJyOsK2.WqWM$12.pXuItHpLpQpX$14.MO!",
      "$$$$$$11.TqF$12.wOyJxAvCsSvH$8.rQ4.uS5yO$7.OrT4.qWtHsUxP2yOwQ$7.pGpIO2MH.rTtWuI3yOuN$9.pV2rQyOR.sXwD4yOpL$9.pQsA2.rVrBrOxN4yOrO$5.M3.pDyO4.tH5yOsN$6.xC2.CpXwQ3.tM4yOyGtB$6.2vRrDrJ.qFpB.RyJ4yOxAtH$6.rDyOqRsPuArTtEvH6yOxCsS$6.pGyBvMqRtTwGxU8yOqU$7.wT12yOxUO$7.sA12yOtO$8.J10yOvEM$10.tWxAyByGxS2wQvHrJE$13.HpGpDJ!",
      "6.CEHJOTW4pBTMHEC$4.2CHMTpDpIpNpSpVqCqHqFpXpNpBOJEC$3.CEJTpGpSqCqHqMqRqWrD2rLrGqRqCpLWOHC$2.CHMWpNqHqWrG2rJrLrOrVsFsKsIrTrDqKpSpDRHC$.CHOpBpQqMrGrVsFsCrVrTrVsCsK2sPsKsArLqRpXpIRHC$CEMpBpQqKrDsAsK2sNsI2sCsFsK2sNsKsIsFrQqWqCpGOE$CJWpNqKrBrOsCsKsNsP5sSsPsNsK2sNsKrVrBpXpBJC$HRpIqFqWrJrQsCsKsStBtJtOtRtOtMtHtBsUsSsUsXsSrVqRpNRH$JpBpXqUrLrQrTsCsPtHuAuNuSuVuQuLuFtWtRtMtJ2tMsSrOqFpDM$OpLqPrO3sCsKtBtWuVvM2vUvPvHuXuQuIuD3tWtJsIqUpNR$WpXrDsCsKsNsPtBtTuSvHvRvW2wDwBvRvHuXuQuI2uDtTsUrJpXW$pDqFrLsIsNsPtBtTuQ2vH2uXvHvR2wBvRvMvCuQuFuDtWtErTqHpD$pIqHrLsFsNsStHuIvHvPuXuFtWuDuSvJ2vRvMvEuSuFuAtWtJsFqPpI$pLqKrJrVsIsStMuQvRvUvCuA2tMuAuVvMvPvMvEuQuF2tWtOsNqUpL$pLqMrGrQsAsNtJuNvRwDvMuItRtOuAuVvMvRvPvEuSuF2uAtTsPqWpN$pNqMrJrQrVsItHuIvJwDwBvCuIuDuNvHvWwBvUvJuVuI2uDtTsSqWpL$pNqPrLrVsAsItBuAuXvUwDvRvEuXvJvW2wDwBvPuXuL2uFtTsNqRpI$pNqRrQsF2sIsUtRuNvH2vU2vPvW2wDwBvWvPuXuL2uFtOsCqKpD$pIqPrTsKsNsKsStJuDuVvJ3vPvWwDwBvUvRvJuSuIuFtWtBrOpXW$pDqHrLsIsNsKsNtBtTuLvC2vHvJvP2vUvRvJuXuLuDuAtMsKqWpNO$RpSqWrTsFsIsKsUtMuDuQ3uXvCvHvJvHuVuLuDtWtRsXrQqFpDJ$JpDqCrBrTsCsKsStJtTuI2uNuLuNuQuSuQuLuDtWtRtBsCqUpNRE$ERpIqFrDrTsIsUtJtTuAuFuD2uAuD3uFuAtRtEsIrDpXpBJC$CHTpNqKrGsAsPtJtTuAuDtW2tTtWuAuDuAtRtBsIrGqFpGME$.EMWpNqKrDsAsUtMtT2tWtT2tWuAtWtMsUsArBqCpGOE$.CEMWpNqFqWrTsKsUtEtHtJ2tMtHsXsIrOqRpVpDOEC$2.CEJTpGpSqKqWrJrQsAsCsFsCrVrJqRqCpLWMEC$4.CHOWpGpNpVqFqKqMqPqKqFpVpLpBOJE$5.CEHMRWpD3pGpDpBTOJEC!",
    ],
  },
  pacman: {
    name: "Pacman", from: 'tutorial',
    R: 13, T: 2, functions: 'bell', soft: true,
    kernels: [
      { b: '1,0', m: 0.362, s: 0.0404, h: 0.17, r: 0.57, c0: 0, c1: 0 },
      { b: '1', m: 0.257, s: 0.1469, h: 0.41, r: 0.5, c0: 0, c1: 0 },
      { b: '1,1/4', m: 0.247, s: 0.0245, h: 0.72, r: 0.8, c0: 0, c1: 0 },
      { b: '1', m: 0.199, s: 0.0575, h: 0.24, r: 0.91, c0: 1, c1: 1 },
      { b: '1', m: 0.288, s: 0.0699, h: 0.34, r: 0.67, c0: 1, c1: 1 },
      { b: '1', m: 0.26, s: 0.0346, h: 0.74, r: 1, c0: 1, c1: 1 },
      { b: '1', m: 0.108, s: 0.0786, h: 0.5, r: 0.89, c0: 2, c1: 2 },
      { b: '1,0', m: 0.597, s: 0.1136, h: 0.18, r: 0.55, c0: 2, c1: 2 },
      { b: '1,0', m: 0.476, s: 0.1894, h: 0.35, r: 0.59, c0: 2, c1: 2 },
      { b: '1', m: 0.481, s: 0.143, h: 0.53, r: 0.98, c0: 0, c1: 1 },
      { b: '1', m: 0.343, s: 0.0914, h: 0.17, r: 0.62, c0: 0, c1: 2 },
      { b: '1,1', m: 0.197, s: 0.0732, h: 0.55, r: 0.57, c0: 1, c1: 0 },
      { b: '1', m: 0.247, s: 0.1089, h: 0.2, r: 0.6, c0: 1, c1: 2 },
      { b: '1/4,1,0', m: 0.393, s: 0.1117, h: 0.42, r: 0.78, c0: 2, c1: 0 },
      { b: '1,1/12', m: 0.179, s: 0.0906, h: 0.23, r: 0.84, c0: 2, c1: 1 },
    ],
    cells: [
      "11.11C18.C$10.3CEMrBpB4E4C13.5C$9.C2HEsPtOuVxHtBuNwQvPO3C15.3C$8.CETsXxPxNMOsUyLyBROrQvR2EC$7.2CRyE2yLpSpIpQtWvHtTpGpBpDyLuDR2C$6.2CEyBpSuSvWsPrVtBuQvRuSpNpIsSxPyLyEtW2C$5.2CEpBsKpNqCsNtEvPwLwQxFwQvEuSvPvUrGRpXqF2C9.C$4.C2ETyB2pSsPvWuVvEvPsAtBxAxFxCwVuVpNpGpBwV2C9.3C$3.2CTrOxXqCqMsPwQwVqRrL2WpNrTuNsKuSwGqRqUuIyGH2C$3.CMwVyBqRsPsFwVxXuSpSH3EJRpNuXxKqMtJvRyByEJC$3.CqUyExAsXwBuSxKyEqPM2EMR3EWuVsNuXuNuAOuVC8.C$2.CEsIyExSwBwTvPtTqHOHEOJHJ2EHrBsPwOwBvHJvCC7.4C$2.CEqKyGxHvEwGpQOHEHxPtE2CHJEHqHsCwVwGvJpVpIC$2.2CpDyBpVqUtORJEHpDxPqH2CJyBvJJqCuQwBvMrLyEE2C$3.CJxPpIpGrQtBpD2JpGyBJEHxUxFyBOpBsPuQpXqFxUE2C7.C$3.CEyBpQ2pIyLyJR2JwQOJMxCxUqH2WuVvPqMpNxFHEC7.3C$2.2CExPwVpVpLyLyJT2JsFRJMOMEWpDwDwIsKpLyBHEC8.2C$2.2CEqMyB2pVyJyEpD2JOM2JH2EWtT2xFxAtWxN2EC$2.CEMyEwTpIpSqFqCqFpG3JMRMJMqFwG2xKwOxUJ2C$2.CHxPyBWTpXqCpGpLrLsAMJqCyGyJpNpBpLwDxFxCpBsFE2C$.2CJyEwOpSWuV2rGxAyLxFWOqCxUyLpIWpQwTxHqFHpL2C6.2C$.2CJxU2xXyEyJpGpNxFyLvR2MWyLyEpDpBqRyGyLpN2MC8.3C$2.CExKyExXsSyEMJpNyBwBJMRwLpXRTrLyOxSxXrJEC$2.CEJtWxUrBsSMHJyExSOJRxNpBOMqCxP2R2EC5.2C$2.4C3EWrBvW2yJpLMxKyJyBsUtEwOM2JEC7.2C$2.C2.3CE2CTqFwGyByExNRuVuDqKEC2EC$7.5CHW2TsNrLpQ2E4C$11.2CEC2EH3E2C$3.3C5.10C12.C$4.3C4.2C2.3C15.C$10.2C21.C$10.C16.C5.C$28.C$$$19.C$18.C!",
      "15.3C$12.10C$11.12C$10.15C$8.18C$8.7C3E9C$7.5C3E3H3E7C$6.5CEHJMRpIpDMJH2E5C$5.5CEHMqPwOxPxSxPwQtBpVJ2E5C$5.4CEHMuVyB5yJxXxFrJJE5C$4.5CEMpXyEyJyGuSrLuD3yJxCpDHE4C$4.4CEJpBxPyJyEpD2JMpLyEyLyEuQJE4C$3.5CEOqFyEyGwBHE2HJqUyByJwVME4C$3.5CJWrT2yEuD2HJ2HpDuXyJxKM2E3C$3.4CEMpGsFyEyGwQW2J2HpGxUyJxHME4C$3.4CEMpIrBxPyJyEwLrTOHMxHyEyJwGME4C$3.4CEMpGqMwLyGyJxUvWrBWsNyByJyEtJJE4C$4.3CEMpDqFtWyB2yJyE2xPyE2yJxPTHE4C$4.3CEJWpXsPxKyE2yJyG2yJyExUpSM2E4C$5.2C2ERpQsCwLxNxP2xNxUxPtWqMRHE4C$5.3CEJWpVrLuFsSqMqFqMqHpGTJE2C.2C$7.2CEJOpGqHpVpIpDpBWMJE2C2.C$8.2CEHJTWROMH2E2C2.C$9.2C2E2H3E4C2.2C$10.4CE6C2.2C$11.12C$11.C4.5C$11.C!",
      "2OM2ORT2WRO3J2H4E2HJMOT2WT3WRO2JMRpBpGpDTM2H$OM2ORTWTRMJ6H6EHJMR4WTOMJMpBqUxAxHxFwOpSRJ$OMORT2WRMJH2EH3J2H5EHJOT2WTRO2MRpQxAxS2xUxNwDpDM$3ORWTRMH3EJOTpIpLWO2MJ3EHJO3RO3MpDuF2xUxCxNyBxSvUW$2ORWTOMH3EJpDsPvR2wLvWvCsSqUWMJE2HJM2O4MpIxAxXwVpGpBvRxXxFpI$ORTWOJH2EHMpSuSxAwQvHxPxFtMxFwQvHsSWMJH2J6MpDvJ2xXwLpVuAxXxFpN$RTWRJH2EHMpNvWxKwBqWuLwGpQpBxHxPxCwLvJqPRJH7JRpVxFxU3yBxSwDpD$RWTMH3EJpIwOxNtWpDuV2wQ2vRwVwGpBrBxKwBqUM2H7JOpDtEwQxAwVvJpIR$TWRJ3EHpBuNxNxKpItBxFxKxFxKxNxFwGrDvHxHxAuQR3H4JH2EHJM2ROMJ$WTMH3EOqPxHxPwIwLxNxKvPtRuIxAxKxFwOwLtEvWvUWJE5H2E3C4EHJ$WRJH2EJpIxCxSsNpG2xKtWpSpBpDqPvP2xFwLqRvMwBpDJ2E4H2E6C2EH$WRJ2EJRwOxXxHRpDxKwGpDJEHOqRuDxKwTpDsPwTpVJ8E7CEH$WOJ2HTpVxUxXxCvMxAwQqFJE2CHpGrGxNxHsPwVxArGJ5EH3E6CEH$WOJHMpQtMyExKwQwGxHwDTE3CEWqKxKxHuSxNwVpSJ4E2H3JH2E2C2EJ$WOJHMqCuNyGxPwBrBtTvHME3CHpGrGxKvWTxKwVpLJE2CEHJWpSqPqCpGOJ3EJ$TM2HJpIrD2yExSxPxKrOJE2CEMrLwLxKvWWxNwLpBHE2CEJRqUxN2xUxPwTpNO2HJ$TMHEJWpVxUyGyExXwQpLJ3EHWvPwVxKwQqPxPwBWHE2CEMWuLxU2yBxXxPwIpDMHJ$RJ3EJOqHwTxUxAsARJ2EJTuNxAxHsAvCxKxPvEO2E2CEMpDxHyBwQuDxKyBxUwGW2J$OH4EHOpIpVpLTMJHJWuDxAxKwQRpBxPxKrBME3CEMWxAyBxFpIpDvCxXxHpNMJ$MHE2C2EHJMOM3JTqPxFxHwIvMrQwGxSwOWHE3CEHMqKxPyBxUqUsCxUxKpSOJ$J2E4CE2H4JMpNxKxStOsNvMxKxUxKrLM2E4C2EOqHxFxUyBxXxUwTpIOJ$JH6E2H3JMTrOyBxX2wOxCxXxUvWO2E7CEJpBuSwTxAwGpST2M$JMR2WO2MJ3HJMpBsFyEyJ3yEyBwLTHE9C2EJR2pBR3M$OpIwGxFxHxAwTvMpLOH2EHOpQuIyByExXxPrJTH13C2EH2J2MO$WsXxUyBxX3yBxFpLJ3EHJWpLpNpGWME5C4E6C2E2JMRT$pBwQyBxC2pDpVyBxUsFM7EH3E5CEJ2OJ2E4C2EJORTW$WtTxXxStBqCvHyBxSpNJE14CEMpIvWwLqKRME2C2EHMR3W$OqCxP4yBxXwIRE15CHpIxHxXyBxUwQpXM3EHMR2W2T$JTqPxK2xUxPuSWH6C2E7CEOwLyBxSxFyBxUxKpIJEHJO2WT2R$JMpGrLwIwOuDpNME5C4E6CERxAyBuNpQxSyBxSqCM2HJRWT3R$2JMRWTRJE4CEJRqUqKRHE4CETxFyBqCWuSyBxXtHRHJMTWTR2O$5J2HE4CEJqMxAxPxNwIpBME3CEOwOyBxNpQwQyBxUrOR2JOTW2R2O$OM3JH3E3CHpIxKyBxU2xXwBpIH3CEJpVxPyB2xXxUxKpNM2JO2W2R2O$TRO2M2J5EOwLxXxPpDqMyBxHqUJE3CERrTxKxPxNvWqHT2JMR2WR3O$2W2TROMJH2EHWxHyBvPWvWyBxKrBJE3CEJTpNpXpQpBR3JOTWTR3O$2T4WTRMJHJpBxCyBxKwDxXyBvWpVJ5EHJMOM4JMR2W2R3O$3R2T3WRM2JTrBxS3yBxNpXpBJ4EH8JMRTWTR4O$3O3RTWTRMJMpDqWxAxHuVpXTM3H2J8MORTWT2R4O$5O2RTWTOMJMT2pDWO4JMO2RT6RT2WT2R5O!",
    ],
  },
  wanderer: {
    name: "Smooth wanderer", from: 'tutorial',
    R: 13, T: 10, functions: 'bell', target: [true],
    kernels: [
      { b: '3/4,1', m: 0.1, s: 0.005, h: 1, r: 1, c0: 0, c1: 0 },
    ],
    cells: [
      "$6.5CEHJMJC$5.EHECE2JOWpBpDpGM2C$4.C2RT2WpBpGqCqWsIuDuNtJrDTJC$3.CRH2MOWpLqF2qUpLRpBqWvMvRqWpBH$2.2CJMJOpBpQpXqHRCJHO2RrVwGsXqHWC$2.2CMJOpBpGpSqMpIMEJRTW2RsAvUtErJpG$2.2CJORpGpLpXqRH2MHWTpD2pIqPsXuDsCrGE$4.HpBTpIpNqFpXMOpIEOpIpXqUqRrJsItHsCrJpL$4.HOWpGpNqMJOpGpVTpSMWqCqRrQsUtEsSrDqF$3.2CHWpDpQqW3TWrLrJsPJOpLrGtHuFtTrJqF$4.CH2WpLqF3.C2rJrLROWrBuDvJuIrOpV$5.RpBTpLpX2.CEHpIpBRTpGsC2uVtRrLpG$5.JpNTpNrDRpDpI2pL2pGpDpGpXuFuLtTsUrBO$6.TpVpLsFTJOpNrBqUpIpGpLsUuNtJsKrTqPC$7.WpXqUtB2RpLqUqMpIpGqR2tTsCrGqWqC$7.CpGqFsUtBpDR2TRpBrTuFtHrDqRqUW$8.CWqKsSuLrLTMOpXuAuXsFqW2qR$10.CWqUuNvWuDtTvEuVsUrTrGrBH$14.HpGqHqWrDrGrBqFH$16.CHMOH!",
    ],
  },
};
