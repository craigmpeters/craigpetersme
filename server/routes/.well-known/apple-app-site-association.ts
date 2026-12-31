// Serve directly from the Worker so the extensionless Apple endpoint returns JSON.
export default defineEventHandler(() => ({
  applinks: {
    details: [{
      appIDs: ['4VL692ZU4A.me.craigpeters.OrcGame'],
      // Apple matches six characters. Both the app and the site must check the digits.
      components: [{ '/': '/orcgame/join/??????' }]
    }]
  }
}))
