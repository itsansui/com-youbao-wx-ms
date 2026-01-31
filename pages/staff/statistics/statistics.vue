<template>
</template>
<script>
import { getActivityStatisticsApi } from "@/api/activity";
export default {
    data() {
        return {

        };
    },
    methods: {
        async getActivityStatistics() {
            try {
                const res = await getActivityStatisticsApi({
                    activityId: 1,
                });
                console.log(res);
                
            } catch (error) {

            }
        },
    },

}


</script>