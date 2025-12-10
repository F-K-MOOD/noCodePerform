import stylelintConfigRecommended from "stylelint-config-recommended";
import stylelintConfigRecommendedVue from "stylelint-config-recommended-vue";

export default {
  extends: [stylelintConfigRecommended, stylelintConfigRecommendedVue],
  rules: {
    "no-empty-source": null,
  }
};
