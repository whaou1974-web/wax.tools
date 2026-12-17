// Point d'entrée du bundle wallet : mêmes bibliothèques et mêmes versions que l'ancien chargement via esm.sh.
import {SessionKit} from "@wharfkit/session";
import {WebUIRenderer} from "@wharfkit/web-ui-renderer";
import {WalletPluginAnchor} from "@wharfkit/wallet-plugin-anchor";
import {WalletPluginCloudWallet} from "@wharfkit/wallet-plugin-cloudwallet";

export function createKit({appName, chains}) {
  return new SessionKit({
    appName,
    chains,
    ui: new WebUIRenderer(),
    walletPlugins: [new WalletPluginAnchor(), new WalletPluginCloudWallet()],
  });
}
