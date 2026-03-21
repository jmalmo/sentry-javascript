/**
 * Abstract this out because we call it in multiple places, and it's cheaper to
 * only do one time for any given request.
 */

import type { ExpressRequest } from './types';
import { getIsolationScope } from '../../currentScopes';
import { httpRequestToRequestData } from '../../utils/request';

const didSetProcessingMetadata = new WeakMap<ExpressRequest, boolean>();

export function setSDKProcessingMetadata(request: ExpressRequest) {
  if (!didSetProcessingMetadata.get(request)) {
    const normalizedRequest = httpRequestToRequestData(request);
    getIsolationScope().setSDKProcessingMetadata({ normalizedRequest });
    didSetProcessingMetadata.set(request, true);
  }
}
