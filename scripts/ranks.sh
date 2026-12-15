while read -r file bound; do ./rank "$bound" < "$file" || exit 1; done < smoothJobs
