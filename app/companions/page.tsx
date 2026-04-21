import {getAllCompanions} from "@/lib/actions/companion.actions";
import CompanionCard from "@/components/CompanionCard";
import {getSubjectColor} from "@/lib/utils";
import SubjectFilter from "@/components/SubjectFilter";
import SearchInput from "@/components/SearchInput";

interface PageProps {
	searchParams: Promise<{
		subject?: string;
		topic?: string;
	}>;
}

const CompanionLibrary = async ({ searchParams }: PageProps) => {
	const params = await searchParams;

	const subject = params.subject ?? '';
	const topic = params.topic ?? '';

	const companions = await getAllCompanions({ subject, topic });

	return(
		<main>
			<section className="flex max-sm:flex-col justify-between gap-4">
				<h1>Companion Library</h1>
				<div className="flex gap-4">
					<SearchInput />
					<SubjectFilter />
				</div>
			</section>
			<section className="companions-grid">
				{companions.map((companion) => (
					<CompanionCard
						key={companion.id} {...companion}
						color={getSubjectColor(companion.subject)}
					/>
				))}
			</section>
		</main>
	)
}
export default CompanionLibrary