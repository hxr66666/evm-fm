import { defineExtensionMessaging } from '@webext-core/messaging';
import {ChainTransaction,Chain} from "@/components/chains";

interface ProtocolMap {
    chainMessage(s: ChainTransaction): number;
    selectChainChange(chain: Chain): boolean;
}

export const { sendMessage, onMessage } = defineExtensionMessaging<ProtocolMap>();