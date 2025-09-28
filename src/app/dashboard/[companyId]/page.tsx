import { fetchCompanies, fetchPosts } from "@/lib/api";
import { Company, Post } from "@/lib/data";
import { SourceBreakdownChart } from "@/components/charts/SourceBreakdownChart";
import PostSection from "@/components/post/PostSection";

// URL 파라미터(params)의 타입을 정의합니다.
type Props = {
  params: {
    companyId: string;
  };
};

// params를 받아 특정 회사의 데이터를 렌더링합니다.
export default async function CompanyDetailPage({ params }: Props) {
  const { companyId } = params;

  // --- 데이터 불러오기 ---
  // 임시: 모든 데이터를 불러온 후 특정 회사 데이터만 필터링합니다.
  // (실제 앱에서는 fetchCompanyById(companyId) 같은 함수를 만드는 것이 좋습니다.)
  const allCompanies: Company[] = await fetchCompanies();
  const company = allCompanies.find((c) => c.id === companyId);

  const allPosts: Post[] = await fetchPosts();
  const posts = allPosts.filter((p) => p.resourceUid === companyId);

  // 만약 URL에 해당하는 회사가 없으면 에러 메시지를 보여줍니다.
  if (!company) {
    return <div>Company not found.</div>;
  }

  return (
    <div>
      <header>
        <h1>{company.name}</h1>
        <p>Country: {company.country}</p>
      </header>

      <section style={{ marginTop: "2rem" }}>
        <h2>Emissions Chart</h2>
        <SourceBreakdownChart
          selectedCompanyId={company.id}
          allCompanies={allCompanies}
        />
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>Related Posts / Reports</h2>
        {/* {posts.length > 0 ? ( */}
        {/*   <ul> */}
        {/*     {posts.map((post) => ( */}
        {/*       <li key={post.id}> */}
        {/*         <strong>{post.title}</strong> ({post.dateTime})<p>{post.content}</p> */}
        {/*       </li> */}
        {/*     ))} */}
        {/*   </ul> */}
        {/* ) : ( */}
        {/*   <p>No related posts found for this company.</p> */}
        {/* )} */}
        <PostSection initialPosts={posts} companyId={companyId} />
      </section>
    </div>
  );
}
