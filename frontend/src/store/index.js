import Vue from 'vue';
import Vuex from 'vuex';
import api from '../services/api';

Vue.use(Vuex);

export default new Vuex.Store({
  state: {
    user: null,
    certificateRequests: [],
    loading: false,
    error: null,
  },
  mutations: {
    SET_USER(state, user) {
      state.user = user;
    },
    SET_CERTIFICATE_REQUESTS(state, requests) {
      state.certificateRequests = requests;
    },
    SET_LOADING(state, loading) {
      state.loading = loading;
    },
    SET_ERROR(state, error) {
      state.error = error;
    },
  },
  actions: {
    async fetchUser({ commit }) {
      commit('SET_LOADING', true);
      try {
        const response = await api.getUser();
        commit('SET_USER', response.data);
      } catch (error) {
        commit('SET_ERROR', error);
      } finally {
        commit('SET_LOADING', false);
      }
    },
    async fetchCertificateRequests({ commit }) {
      commit('SET_LOADING', true);
      try {
        const response = await api.getCertificateRequests();
        commit('SET_CERTIFICATE_REQUESTS', response.data);
      } catch (error) {
        commit('SET_ERROR', error);
      } finally {
        commit('SET_LOADING', false);
      }
    },
    async requestCertificate({ dispatch }, requestData) {
      commit('SET_LOADING', true);
      try {
        await api.requestCertificate(requestData);
        await dispatch('fetchCertificateRequests');
      } catch (error) {
        commit('SET_ERROR', error);
      } finally {
        commit('SET_LOADING', false);
      }
    },
  },
  getters: {
    isAuthenticated(state) {
      return !!state.user;
    },
    getCertificateRequests(state) {
      return state.certificateRequests;
    },
    getLoading(state) {
      return state.loading;
    },
    getError(state) {
      return state.error;
    },
  },
});