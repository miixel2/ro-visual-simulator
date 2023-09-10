<template>
    <div class="container-jobs">
        <!--        <ul class="ul-jobs">-->
        <!--            <li v-for="(job, index) in jobs" :key="index" class="li-job">-->
        <!--                <img-->
        <!--                    :id="job.id.toString()"-->
        <!--                    v-lazy="{ src: getImgAssets(`icon_jobs_${job.id}.png`), delay: 500 }"-->
        <!--                    :class="{ 'job-selected': job.id === parseInt(character.job[0]) }"-->
        <!--                    :alt="job.name"-->
        <!--                    :title="job.name"-->
        <!--                    :name="job.name"-->
        <!--                    data-bs-toggle="tooltip"-->
        <!--                    data-bs-placement="top"-->
        <!--                    @click="clickJob($event)"-->
        <!--                />-->
        <!--            </li>-->
        <!--        </ul>-->
        <table class="table table-responsive table-bordered">
            <tbody>
                <tr>
                    <td
                        v-for="job in noviceJob"
                        :key="job.id"
                        class="text-center"
                        colspan="13"
                        :class="{ 'job-selected': job.id === selectedJob }"
                    >
                        <img
                            :id="job.id"
                            v-lazy="{ src: getImgAssets(`icon_jobs_${job.id}.png`), delay: 500 }"
                            class="job-image"
                            :alt="job.name"
                            :title="job.name"
                            :name="job.name"
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            @click="clickJob($event)"
                        />
                    </td>
                </tr>
                <tr>
                    <td
                        v-for="job in firstJob"
                        :key="job.id"
                        class="text-center"
                        :colspan="job.colspan ? job.colspan : 1"
                        :class="{ 'job-selected': job.id === selectedJob }"
                    >
                        <img
                            :id="job.id"
                            v-lazy="{ src: getImgAssets(`icon_jobs_${job.id}.png`), delay: 500 }"
                            class="job-image"
                            :alt="job.name"
                            :title="job.name"
                            :name="job.name"
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            @click="clickJob($event)"
                        />
                    </td>
                </tr>
                <tr>
                    <td
                        v-for="job in secondJob"
                        :key="job.id"
                        class="text-center"
                        :class="{ 'job-selected': job.id === selectedJob }"
                    >
                        <img
                            :id="job.id"
                            v-lazy="{ src: getImgAssets(`icon_jobs_${job.id}.png`), delay: 500 }"
                            class="job-image"
                            :alt="job.name"
                            :title="job.name"
                            :name="job.name"
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            @click="clickJob($event)"
                        />
                    </td>
                </tr>
                <tr>
                    <td
                        v-for="job in transcendenceJob"
                        :key="job.id"
                        class="text-center"
                        :class="{ 'job-selected': job.id === selectedJob }"
                    >
                        <img
                            :id="job.id"
                            v-lazy="{ src: getImgAssets(`icon_jobs_${job.id}.png`), delay: 500 }"
                            :alt="job.name"
                            class="job-image"
                            :title="job.name"
                            :name="job.name"
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            @click="clickJob($event)"
                        />
                    </td>
                </tr>
                <tr>
                    <td
                        v-for="job in thirdJob"
                        :key="job.id"
                        class="text-center"
                        :class="{ 'job-selected': job.id === selectedJob }"
                    >
                        <img
                            :id="job.id"
                            v-lazy="{ src: getImgAssets(`icon_jobs_${job.id}.png`), delay: 500 }"
                            class="job-image"
                            :alt="job.name"
                            :title="job.name"
                            :name="job.name"
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            @click="clickJob($event)"
                        />
                    </td>
                </tr>
                <!--                <tr>
            <td
                v-for="job in fourth_job"
                :key="job.id"
                class="text-center"
                :class="{
                    'job-selected': job.id === this.selected_job,
                }"
            >
                <img
                    :id="job.id"
                    v-lazy="{ src: getImgAssets(`icon_jobs_${job.id}.png`), delay: 500 }"
                    class="job-image"
                    :alt="job.name"
                    :title="job.name"
                    :name="job.name"
                    data-bs-toggle="tooltip"
                    data-bs-placement="top"
                    @click="clickJob($event)"
                />
            </td>
        </tr>-->
                <tr>
                    <td
                        v-for="job in expandedFirstJob"
                        :key="job.id"
                        class="text-center"
                        :colspan="job.colspan ? job.colspan : 1"
                        :class="{ 'job-selected': job.id === selectedJob }"
                    >
                        <img
                            :id="job.id"
                            v-lazy="{ src: getImgAssets(`icon_jobs_${job.id}.png`), delay: 500 }"
                            class="job-image"
                            :alt="job.name"
                            :title="job.name"
                            :name="job.name"
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            @click="clickJob($event)"
                        />
                    </td>
                    <td colspan="13"></td>
                </tr>
                <tr>
                    <td
                        v-for="job in expandedSecondJob"
                        :key="job.id"
                        class="text-center"
                        :class="{ 'job-selected': job.id === selectedJob }"
                    >
                        <img
                            :id="job.id"
                            v-lazy="{ src: getImgAssets(`icon_jobs_${job.id}.png`), delay: 500 }"
                            class="job-image"
                            :alt="job.name"
                            :title="job.name"
                            :name="job.name"
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            @click="clickJob($event)"
                        />
                    </td>
                    <td colspan="2"></td>
                    <td colspan="1"></td>
                    <td colspan="1"></td>
                    <td colspan="1"></td>
                    <td colspan="13"></td>
                </tr>
                <tr>
                    <td
                        v-for="job in expandedThirdJob"
                        :key="job.id"
                        class="text-center"
                        :class="{ 'job-selected': job.id === selectedJob }"
                    >
                        <img
                            :id="job.id"
                            v-lazy="{ src: getImgAssets(`icon_jobs_${job.id}.png`), delay: 500 }"
                            class="job-image"
                            :alt="job.name"
                            :title="job.name"
                            :name="job.name"
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            @click="clickJob($event)"
                        />
                    </td>
                    <td colspan="1"></td>
                    <td colspan="13"></td>
                </tr>
                <!--                <tr>
            <td
                v-for="job in expanded_fourth_job"
                :key="job.id"
                class="text-center"
                :class="{
                    'job-selected': job.id === this.selected_job,
                }"
            >
                <img
                    :id="job.id"
                    v-lazy="{ src: getImgAssets(`icon_jobs_${job.id}.png`), delay: 500 }"
                    class="job-image"
                    :alt="job.name"
                    :title="job.name"
                    :name="job.name"
                    data-bs-toggle="tooltip"
                    data-bs-placement="top"
                    @click="clickJob($event)"
                />
            </td>
        </tr>-->
            </tbody>
        </table>
    </div>
</template>

<script lang="ts" setup>
import job from '@/static/data/character/job.json'
import { useCharacterStore } from '~/stores/character'
import { getImgAssets } from '~/composables/useAssets'

const { character, SAVE_JOB, SAVE_JOB_NAME } = useCharacterStore()
const noviceJob = job.noviceJob
const firstJob = job.firstJob
const secondJob = job.secondJob
const transcendenceJob = job.transcendenceJob
const thirdJob = job.thirdJob
const expandedFirstJob = job.expandedFirstJob
const expandedSecondJob = job.expandedSecondJob
const expandedThirdJob = job.expandedThirdJob
const regularMount = job.regularMountList
const cashMount = job.cashMountList
let selectedJob: string = '0'

const clickJob = (event: any) => {
    // from old
    selectedJob = `${event.target.id}` || ''
    let jobId = selectedJob
    if (character.cashMountChecked) {
        for (const index in cashMount) {
            if (cashMount[index].jobId === selectedJob) {
                jobId = cashMount[index].mountId
            }
        }
    } else if (character.regularMountChecked) {
        for (const index in regularMount) {
            if (regularMount[index].jobId === selectedJob) {
                jobId = regularMount[index].mountId
            }
        }
    }
    SAVE_JOB(jobId)
    SAVE_JOB_NAME(event.target.getAttribute('name'))
}

// watch: {
//     '$store.state.cash_mount_checked': {
//       deep: true,
//       handler(newValue, oldValue) {
//   const currentJob = parseInt(this.$store.state.character.job[0])
//   if (newValue === 1) {
//     if (currentJob in this.cash_mount_list) {
//       this.SAVE_JOB(this.cash_mount_list[currentJob])
//     }
//   } else {
//     Object.keys(this.cash_mount_list).forEach((key) => {
//       if (this.cash_mount_list[key] === currentJob) {
//         this.SAVE_JOB(parseInt(key))
//       }
//     })
//   }
// },
// '$store.state.regular_mount_checked': {
//   deep: true,
//     handler(newValue, oldValue) {
//     const currentJob = parseInt(this.$store.state.character.job[0])
//     if (newValue === 1) {
//       if (currentJob in this.regular_mount_list) {
//         this.SAVE_JOB(this.regular_mount_list[currentJob])
//       }
//     } else {
//       Object.keys(this.regular_mount_list).forEach((key) => {
//         if (this.regular_mount_list[key] === currentJob) {
//           this.SAVE_JOB(parseInt(key))
//
//         }
//       })
//     }
//   },
// },
// },
</script>

<style scoped>
.job-selected {
    background-color: #0d6efde4 !important;
}

.job-image {
    align-self: flex-start;
}

@media (max-width: 820px) {
    .job-image {
        height: 18px;
    }
}

.table {
    margin-bottom: 0px !important;
}
.table > :not(caption) > * > * {
    padding: 1px;
}
</style>
