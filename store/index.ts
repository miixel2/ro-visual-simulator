import { createStore } from 'vuex'

import { State, state } from '@/store/state'
import { mutations } from '@/store/mutations'
import { actions } from '@/store/actions'
import { getters } from '@/store/getters'

export const store = createStore<State>({
    state,
    getters,
    mutations,
    actions,
    modules: {},
})
