<template>
    <div class="container-jobs">
        <ul class="ul-jobs">
            <li v-for="(job, index) in jobs" :key="index" class="li-job">
                <img
                    :id="job.id.toString()"
                    :src="getImgAssets(`icon_jobs_${job.id}.png`)"
                    :class="{ 'job-selected': job.id === parseInt(character.job[0]) }"
                    :alt="job.name"
                    :title="job.name"
                    :name="job.name"
                    data-bs-toggle="tooltip"
                    data-bs-placement="top"
                    @click="clickJob($event)"
                />
            </li>
        </ul>
    </div>
</template>

<script lang="ts" setup>
import job from '@/static/data/character/job.json'
import { useCharacterStore } from '~/stores/character'
import { getImgAssets } from '~/composables/useAssets'

const { character, SAVE_JOB, SAVE_JOB_NAME } = useCharacterStore()
const jobs = job.jobs

const clickJob = (event: any) => {
    SAVE_JOB(event.target.id)
    SAVE_JOB_NAME(event.target.getAttribute('name'))
}
</script>

<style scoped>
.ul-jobs {
    list-style: none;
}

.li-job {
    float: left;
    margin: 2px;
    width: 27px;
    height: 27px;
}

.job-selected {
    border: 2px dashed #0d6efd;
    border-radius: 5px;
    filter: contrast(105%) brightness(110%);
}
</style>
