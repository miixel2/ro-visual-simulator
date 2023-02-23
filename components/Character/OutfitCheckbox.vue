<template>
    <div>
        <input
            id="outfit"
            class="form-check-input"
            type="checkbox"
            value="1"
            :checked="[character.outfit]"
            @change="outfitCheck($event)"
        />
        <label class="form-check-label px-1" for="outfit">{{ $t('outfit') }}</label>
    </div>
</template>

<script lang="ts" setup>
import { useCharacterStore } from '~/stores/character'
const { character, SAVE_OUTFIT } = useCharacterStore()

const outfitCheck = (event: any) => {
    SAVE_OUTFIT(event.target.checked)
}
</script>

<style></style>
