<template>
  <li :class="classes">
    <div class="thumbnail-link__image">
      <img
        v-if="hasImage"
        v-bind="mappedImage"
        loading="lazy"
        class="image-hover--image"
      >
    </div>
    <div class="thumbnail-link__body">
      <p class="thumbnail-link__category card-tag" v-if="hasTags">
        <span v-for="tag in tags" class="card-tag__part">{{ tag }}</span>
      </p>
      <h3 class="thumbnail-link__title h4">
        <a :href="url" v-if="url" class="click-control-element">{{ name }}</a>
        <span v-else>{{ name }}</span>
      </h3>
      <div v-if="description" v-html="description" class="thumbnail-link__description"></div>
      <span v-if="showReadMore && strings.read_more" class="button button--text-link">{{ strings.read_more }}</span>
    </div>
  </li>
</template>

<script>
export default {
  props: {
    name: {
      type: String,
      required: true
    },
    url: {
      type: String
    },
    image: {
      type: Object
    },
    tags: {
      type: Array,
      default() {
        return [];
      }
    },
    description: {
      type: String
    },
    styles: {
      type: Object
    },
    strings: {
      type: Object,
      default() {
        return {};
      }
    },
    showReadMore: {
      type: Boolean,
      default: true,
    },
  },
  computed: {
    hasTags() {
      return this.tags?.length > 0;
    },
    hasImage() {
      return this.image?.src || this.image?.url;
    },
    mappedImage() {
      if (!this.image) return null;
      return {
        width: this.image.width,
        height: this.image.height,
        alt: '',
        src: this.image.src || this.image.url
      };
    },
    classes() {
      const styles = [
        'thumbnail-link',
        `thumbnail-link--style-${this.styles.style}`,
        this.styles.light_mode ? 'module-wrapper--light' : 'module-wrapper--base'
      ];

      if (this.styles.animation !== 'none') {
        styles.push('animate');
        styles.push(`animate--fade-${this.styles.animation}`);
      }

      if (this.styles.image.hover_animation !== 'none') {
        styles.push(`image-hover--${this.styles.image.hover_animation}`);
      }

      if (this.styles.background_color?.color) {
        styles.push('thumbnail-link--has-background');
      }

      if (this.styles.glow_on_hover) {
        styles.push('thumbnail-link--hover-glow');
      }

      return styles;
    }
  },
  mounted: function() {
    const element = this.$el;

    window.themeUtility.clickControl([element]);
    window.themeUtility.animate([element]);
  }
}
</script>
