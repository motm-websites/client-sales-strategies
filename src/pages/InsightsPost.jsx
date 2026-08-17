import { useParams, Link } from 'react-router-dom';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Calendar, Tag, ChevronRight, BookOpen, TrendingUp, Target, Users, BarChart2, Zap } from 'lucide-react';
import { posts } from '../data/posts';
import { images } from '../data/images';
import LeadForm from '../components/lead/LeadForm';

const iconMap = {
  BookOpen,
  TrendingUp,
  Target,
  Users,
  BarChart2,
  Zap,
};

function getRelatedPosts(currentSlug, category) {
  return posts
    .filter((p) => p.slug !== currentSlug)
    .sort((a, b) => {
      if (a.category === category && b.category !== category) return -1;
      if (b.category === category && a.category !== category) return 1;
      return 0;
    })
    .slice(0, 2);
}

function RelatedPostCard({ post }) {
  const PostIcon = post.icon || BookOpen;
  const imgSrc = post.image ? images[post.image] : undefined;

  return (
    <Link
      to={`/insights/${post.slug}`}
      className="group block rounded-2xl border border-white/10 bg-white/4 hover:border-[#cd3e2d]/40 transition-colors overflow-hidden"
    >
      <div className="h-28 overflow-hidden relative bg-[#1a2333]">
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={post.title}
            loading="lazy"
            className="w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1a2333] to-[#0d1117]">
            <PostIcon className="h-8 w-8 text-[#cd3e2d]/50" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117]/80 to-transparent" />
        <span className="absolute bottom-2 left-3 text-[10px] tracking-[0.15em] uppercase font-medium text-[#cd3e2d] font-['Outfit',sans-serif]">
          {post.category}
        </span>
      </div>
      <div className="p-4">
        <h4 className="font-['Urbanist',sans-serif] font-semibold text-sm text-white leading-snug group-hover:text-[#cd3e2d] transition-colors line-clamp-2">
          {post.title}
        </h4>
        <div className="mt-2 flex items-center gap-3 text-xs text-[#9ca3af]">
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {post.readTime}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {post.date}
          </span>
        </div>
      </div>
    </Link>
  );
}

function generateArticleBody(post) {
  const topic = post.slug;

  const articles = {
    'b2b-lead-generation-manufacturing': {
      sections: [
        {
          heading: 'Why Referrals Alone Will Cap Your Manufacturing Business',
          body: `Most engineering and manufacturing companies built their first decade on referrals. A satisfied client mentioned your name in a boardroom, someone called, a deal closed. The model felt reliable because it was — until it wasn't. The fundamental problem with referral-only pipelines is not quality, it is predictability. You cannot schedule a referral. You cannot scale one. And when a major client pauses a project or changes supplier relationships, you have no buffer and no visibility into what comes next.

The industrial B2B market has matured significantly. Buyers are doing more research before any conversation begins. Decision-makers in procurement, engineering management, and operations are evaluating vendors through online channels, LinkedIn presence, and peer networks before they ever respond to an inquiry. A manufacturing company that relies purely on word-of-mouth is invisible to this growing segment of digitally-active buyers.`,
        },
        {
          heading: 'The Structured Lead Generation Framework for Industrial Companies',
          body: `Transitioning from referral dependency to a proactive pipeline requires a structured system, not just activity. The first step is clarity on your ideal customer profile. Not all manufacturing clients are equal — some sectors have longer sales cycles, lower margins, and more fragmented decision-making than others. Identifying which industries and company sizes generate your most profitable, sustainable relationships is the foundation every outreach strategy must be built on.

Once the ideal customer profile is defined, outreach must be multi-channel and personalized. Calling a procurement manager without any prior digital engagement is significantly less effective than calling after they have already seen your LinkedIn content, received a relevant email, and perhaps interacted with a technical article your team published. The sequence matters as much as the message.`,
        },
        {
          heading: 'Account-Based Marketing in a Manufacturing Context',
          body: `Account-Based Marketing (ABM) is not a buzzword for manufacturing companies — it is genuinely the most efficient outreach model for high-value, complex industrial sales. Rather than broadcasting to a wide list and hoping for responses, ABM means selecting a specific set of target companies, understanding their operational priorities, and building engagement with multiple stakeholders within each account before the first commercial conversation.

For a precision component manufacturer, this might mean identifying 40 target OEM customers, mapping out procurement leads and engineering managers at each, and running a coordinated sequence of LinkedIn engagement, email outreach, and direct calls over a six to eight week period. The result is not a higher volume of low-quality inquiries — it is a smaller number of highly qualified conversations with buyers who already understand your positioning.`,
        },
        {
          heading: 'The Follow-Up Discipline That Most Sales Teams Neglect',
          body: `Industry research consistently shows that most B2B sales require between five and eight touchpoints before a buyer commits to a conversation. Most industrial sales teams stop at one or two. The gap between where most teams stop and where conversions actually begin is where significant pipeline is lost.

Systematic follow-up is not about persistence for its own sake — it is about showing up at the moment a buyer's situation changes. Industrial procurement decisions are often triggered by events: a current supplier missing a deadline, a new project requiring a new component category, a management change that opens the door to new vendor evaluations. If your company is consistently present and relevant through structured follow-up, you are positioned to capture these moments when they arrive.`,
        },
        {
          heading: 'Measuring What Matters in Industrial Lead Generation',
          body: `Vanity metrics — email open rates, website visits, LinkedIn impressions — tell you very little about whether your lead generation system is working. The metrics that matter for manufacturing companies are: number of qualified conversations initiated per month, conversion rate from first conversation to proposal, proposal-to-close rate, and average sales cycle length by customer segment.

Tracking these four numbers consistently over a rolling 90-day period will show you exactly where your pipeline is healthy and where it is leaking. Most manufacturing companies discover their conversation-to-proposal rate is strong but their follow-up cadence breaks down before proposals are converted — pointing to a process gap rather than a product or pricing problem.`,
        },
        {
          heading: 'Frequently Asked Questions',
          faq: [
            {
              q: 'How long does it take to see results from a structured B2B lead generation system?',
              a: 'Most manufacturing companies see initial qualified conversations within 6 to 8 weeks of implementing a structured outreach system. Pipeline maturity — where enough opportunities exist to forecast reliably — typically takes 3 to 6 months depending on the average sales cycle length in your sector.',
            },
            {
              q: 'Is LinkedIn actually useful for industrial and manufacturing lead generation?',
              a: 'Yes — particularly for reaching engineering managers, procurement heads, and operations directors. LinkedIn allows direct professional-context outreach that bypasses switchboard gatekeeping that makes cold calling industrial targets difficult. It works best as part of a multi-channel sequence rather than as a standalone channel.',
            },
            {
              q: 'What is the right size of a target account list for ABM in manufacturing?',
              a: 'For most manufacturing companies, a focused ABM list of 30 to 80 target accounts is more effective than a broad list of several hundred. Smaller lists allow for higher-quality personalization and consistent multi-touchpoint engagement — both of which are required for ABM to outperform volume-based outreach.',
            },
            {
              q: 'How do we identify which industries and buyers to target first?',
              a: 'Start with your most profitable existing clients. Identify what their companies have in common — industry, size, operational priorities, geography. Use that pattern to build an ideal customer profile, then search for companies that match it. This approach anchors your targeting in real evidence rather than assumptions.',
            },
          ],
        },
      ],
    },
    'industrial-sales-strategy': {
      sections: [
        {
          heading: 'The Strategic Gap Most Industrial Companies Are Not Addressing',
          body: `Industrial companies often confuse sales activity with sales strategy. The sales team is busy — calls are being made, emails are going out, trade shows are attended. But the pipeline remains lumpy, forecasting is unreliable, and growth is inconsistent. The problem is not effort. It is the absence of a structured strategy that defines who to target, what message to deliver, through which channels, and in what sequence.

A sales strategy for an engineering or manufacturing company is not a plan written once and filed away. It is a living system that connects your ideal customer profile to your outreach channels, your messaging to your buyer's specific operational priorities, and your follow-up discipline to your conversion goals. Without this system, every salesperson is improvising — and inconsistent improvisation produces inconsistent results.`,
        },
        {
          heading: 'Defining Your Ideal Customer Profile with Industrial Precision',
          body: `The most consequential decision in any industrial sales strategy is deciding who not to target. Manufacturing companies that try to sell to every sector, every company size, and every buyer type end up with diluted messaging, inefficient sales cycles, and low win rates. Precision in targeting is a competitive advantage — not a limitation.

Building a genuine ideal customer profile for an industrial B2B company requires analysing existing client data: which sectors generate the most revenue per unit of sales effort, which buyers move fastest through your sales cycle, which clients have the highest retention and expansion rates. The pattern that emerges from this analysis should anchor your target account list — not assumptions about where you think you should be selling.`,
        },
        {
          heading: 'Structuring Your Sales Process for Complex Industrial Cycles',
          body: `Industrial sales cycles are long, involve multiple stakeholders, and are frequently disrupted by budget cycles, internal approvals, and procurement processes that salespeople have no direct control over. The only way to navigate this complexity reliably is to have a clearly defined sales process with stage criteria that are observable and measurable — not based on gut feel.

Each stage of the process should have a specific outcome: an identified problem, a confirmed budget conversation, a technical evaluation completed, a proposal reviewed with the decision-maker directly. When salespeople skip stages or advance deals based on optimism rather than confirmed progress, forecast accuracy collapses and resources are misallocated to deals that were never real.`,
        },
        {
          heading: 'Multi-Channel Outreach for Industrial Decision-Makers',
          body: `Industrial buyers are not monolithic. A procurement head at an EPC company has different information needs, different preferred communication channels, and different decision-making criteria than an engineering manager at a precision component manufacturer. Effective sales strategy maps the channel to the buyer — not the other way around.

Cold calling remains effective for senior operational decision-makers who are not actively monitoring LinkedIn. Email is most effective for sharing technical content and keeping a conversation active between calls. LinkedIn builds credibility and warm context before direct outreach. WhatsApp, used appropriately, accelerates relationship-building once initial contact is established. Direct visits, while resource-intensive, remain the highest-conversion touchpoint for complex technical sales. A 360-degree approach coordinates all of these channels around the same target accounts — creating consistent, professional presence without feeling like random interruption.`,
        },
        {
          heading: 'Building Accountability Into Your Sales System',
          body: `A sales strategy without accountability mechanisms is a wish list. For manufacturing companies building or rebuilding their sales function, accountability means defining specific weekly and monthly metrics that are reviewed consistently, with clear ownership for each. This does not require a complex CRM from day one — it requires honest, consistent tracking of a small number of leading indicators: conversations initiated, qualified leads generated, proposals delivered, and deals closed.

The most common failure mode is tracking only the lagging indicator — revenue — and ignoring the process metrics that determine whether that revenue is coming or not. By the time revenue shortfalls are visible, the problem is already 60 to 90 days old. Tracking leading indicators weekly gives you the visibility to course-correct in real time rather than at the end of a quarter.`,
        },
        {
          heading: 'Frequently Asked Questions',
          faq: [
            {
              q: 'What is the biggest mistake industrial companies make in their sales strategy?',
              a: 'Targeting too broadly. When the ideal customer is described as "any manufacturing company," the messaging becomes generic, the outreach feels impersonal, and conversion rates are low. Narrowing to a specific set of industries, company sizes, and buyer roles dramatically improves every downstream metric.',
            },
            {
              q: 'How should an industrial company handle long sales cycles without losing momentum?',
              a: 'Structured follow-up with value delivery at each touchpoint. Rather than checking in with "just following up," each contact should bring something relevant — a technical insight, a case study, a question that shows you understand their operational context. This keeps the relationship active without feeling like pressure.',
            },
            {
              q: 'When does an industrial company need external sales support versus building in-house?',
              a: 'When the gap between current sales activity and required pipeline is larger than the in-house team can close with process improvements alone, external execution support accelerates growth. External partners with deep industrial B2B domain knowledge also reduce the ramp-up time that internal hires require.',
            },
            {
              q: 'How do we align sales and marketing in an industrial B2B context?',
              a: 'Alignment starts with a shared definition of a qualified lead. When sales and marketing agree on what a good lead looks like — industry, company size, role, and demonstrated intent — outreach becomes consistent and handoffs become clean. Without this shared definition, marketing generates volume and sales rejects most of it.',
            },
          ],
        },
      ],
    },
    'abm-for-engineering-companies': {
      sections: [
        {
          heading: 'Why Account-Based Marketing Is the Right Model for Engineering Sales',
          body: `Engineering and precision manufacturing companies sell complex, high-value solutions to a relatively small universe of qualified buyers. The total addressable market for a premium automation company or a specialty component manufacturer is not millions of prospects — it might be a few hundred genuinely qualified target accounts in the relevant geography and sector. This reality makes volume-based marketing approaches fundamentally mismatched to the sales context.

Account-Based Marketing (ABM) aligns perfectly with industrial B2B selling because it concentrates resources on the accounts most likely to generate significant, long-term revenue — rather than spreading effort across a broad list in hopes that some percentage will convert. For engineering companies, ABM is not a choice between precision and scale; it is recognition that in this market, precision is scale.`,
        },
        {
          heading: 'Building the Target Account List That Powers ABM',
          body: `The foundation of any ABM programme is the target account list, and for engineering companies, building it correctly is a research exercise, not a data-purchase exercise. Bought contact lists are generic and frequently outdated. A genuine ABM list for an engineering company is built by identifying companies that match a confirmed ideal customer profile — the right industry, the right size, the right operational complexity, and ideally a signal that they are currently in a buying cycle or approaching one.

Signals that an account is worth prioritising in an industrial ABM context include: recent capital expenditure announcements, new facility expansions, leadership changes in procurement or operations, regulatory changes affecting their manufacturing processes, or new product launches that require new component categories. These signals transform a static account list into a dynamic, intelligence-driven targeting system.`,
        },
        {
          heading: 'Mapping Decision-Makers Within Target Accounts',
          body: `Industrial purchasing decisions for engineering solutions typically involve three to six stakeholders: a technical evaluator (often a design or project engineer), an operational decision-maker (operations head or plant manager), a procurement lead, and a financial approver. ABM requires identifying and engaging each of these roles within each target account — not just the one contact who responds to the first email.

This multi-stakeholder mapping is what separates ABM from standard prospecting. Standard prospecting finds one contact and hopes they carry the sale internally. ABM builds relationships at multiple levels simultaneously, so the company's value proposition is understood and championed from multiple directions within the account. This approach dramatically reduces the risk that a single gatekeeper or champion departure kills an otherwise viable opportunity.`,
        },
        {
          heading: 'The ABM Engagement Sequence for Engineering Solutions',
          body: `An effective ABM engagement sequence for an engineering or manufacturing solution typically runs over six to ten weeks for initial penetration of a new account. The sequence begins with passive engagement — LinkedIn connection requests with personalised notes, content sharing relevant to the account's sector and operational priorities, perhaps a relevant article or case study sent via email without a hard sell.

After two to three weeks of passive engagement, active outreach begins: a direct call to the technical evaluator referencing a specific operational challenge relevant to their context, followed by a structured email with a relevant case study or technical insight. The goal of the active outreach phase is a single, focused conversation — not a proposal. The conversation is where you learn whether the account is genuinely qualified and whether the timing is right to invest further sales resources.`,
        },
        {
          heading: 'Measuring ABM Success in an Industrial B2B Context',
          body: `ABM success metrics for engineering companies look different from volume-based marketing metrics. Rather than measuring the number of leads generated, you measure account penetration rate (how many target accounts have had at least one meaningful conversation), pipeline coverage from target accounts, and the average deal size from ABM-sourced opportunities versus non-targeted inbound.

Most engineering companies running ABM for the first time find that their ABM-sourced pipeline has significantly higher average deal values and faster progression through the sales cycle than historically sourced opportunities — because the targeting criteria already filtered for high-value accounts and the multi-stakeholder engagement reduced internal friction on the buyer side. The return on the additional research and engagement effort is typically visible within two to three sales cycles.`,
        },
        {
          heading: 'Frequently Asked Questions',
          faq: [
            {
              q: 'How many accounts should be in an ABM target list for an engineering company?',
              a: 'For most engineering companies, a working ABM list of 30 to 80 accounts allows for high-quality, personalized engagement without overwhelming the sales team. Larger lists are possible with dedicated resources but require more structured coordination to maintain the personalization that makes ABM effective.',
            },
            {
              q: 'How long does it take to see pipeline from an ABM programme?',
              a: 'First conversations from target accounts typically begin within six to eight weeks of consistent ABM engagement. Pipeline with real commercial intent usually emerges in the three to five month range, depending on average sales cycle length in your sector. ABM is a compound investment — results improve as account intelligence accumulates.',
            },
            {
              q: 'Can ABM work for companies selling to mid-market manufacturing customers, not just enterprise?',
              a: 'Yes. ABM principles apply at any buyer size — the account intelligence required is simpler for mid-market targets, and the engagement sequence is typically shorter. The core principle of concentrating resources on the right accounts rather than broadcasting to everyone applies regardless of deal size.',
            },
            {
              q: 'What technology or tools are needed to run ABM for an engineering company?',
              a: 'Effective ABM does not require sophisticated technology to start. A well-maintained spreadsheet with account intelligence, a LinkedIn Sales Navigator subscription, and a disciplined email and calling cadence are sufficient to run a focused ABM programme. CRM integration becomes important as the programme scales and account history accumulates.',
            },
          ],
        },
      ],
    },
  };

  return articles[topic] || generateFallbackArticle(post);
}

function generateFallbackArticle(post) {
  return {
    sections: [
      {
        heading: 'Understanding the Core Challenge',
        body: `For engineering and manufacturing companies operating in the B2B space, sustainable growth requires more than a capable product or service. It requires a structured approach to reaching the right buyers, communicating the right value, and following through with the consistency that complex industrial sales cycles demand. Many companies in this sector have strong technical capabilities but lack the systematic outreach infrastructure to connect those capabilities with the buyers who need them most.

The gap between technical excellence and commercial success in industrial B2B is almost always a sales and marketing gap — not a product gap. Companies that close this gap do so by building systems: defined target customer profiles, multi-channel outreach sequences, and disciplined follow-up processes that keep qualified opportunities moving forward even when buyers are slow to respond.`,
      },
      {
        heading: 'Building a Systematic Approach to Industrial Outreach',
        body: `The starting point for any systematic industrial sales programme is clarity about who the right customer is. In engineering and manufacturing markets, the total addressable universe of qualified buyers is often smaller than it appears — and that is a feature, not a bug. Smaller, more precisely defined target lists allow for higher-quality engagement, better personalization, and stronger positioning as a relevant expert rather than a generic supplier.

Once the target list is defined, outreach must be coordinated across multiple channels simultaneously. Industrial buyers — procurement managers, engineering leads, operations heads — are not all reachable through the same channel. Some are active on LinkedIn; others respond better to direct calls or formal email. A multi-channel approach ensures that your company is present wherever the buyer is most receptive, rather than betting everything on one channel that may not fit their communication preferences.`,
      },
      {
        heading: 'The Role of Content and Visibility in Industrial Sales',
        body: `Industrial buyers are doing more research before any commercial conversation begins. A manufacturing company evaluating a new component supplier or engineering services partner will look at your website, your LinkedIn presence, and any technical content your team has published before they respond to outreach. This means that visibility — being discoverable and credible to the right buyers before direct contact — is now part of the sales process, not separate from it.

Practical visibility for an industrial B2B company does not require a large content marketing operation. It requires consistent, relevant communication about the problems your target buyers face and the approaches that work to solve them. Case studies, technical insights, and problem-focused articles position your company as a domain expert — and domain expertise is the most effective credibility signal in an engineering or manufacturing procurement context.`,
      },
      {
        heading: 'Converting Pipeline Into Predictable Revenue',
        body: `Pipeline without conversion discipline is just a list of contacts. The conversion challenge in industrial B2B is primarily a follow-up and process challenge — not a pricing or product challenge. Most lost deals in manufacturing sales are lost to inaction: buyers who were interested but not yet ready, whose situation eventually changed to make a purchase necessary, but whose supplier relationship defaulted to whoever was consistently present rather than whoever was technically best.

Structured follow-up — with defined cadences, value-adding touchpoints, and clear criteria for when to re-engage versus when to pause — is the operational difference between companies that convert their pipeline reliably and those that watch opportunities go quiet and eventually surface as wins for a competitor.`,
      },
      {
        heading: 'Measuring and Improving Your Sales System Over Time',
        body: `Industrial sales systems improve when they are measured. The most important metrics are the ones closest to commercial outcomes: qualified conversations per month, proposals generated, proposals converted, and average days from first contact to closed deal. These four numbers, tracked consistently over a rolling quarter, will show you where your system is working and where it is leaking opportunity.

The discipline of measurement also changes how sales teams operate. When teams know that their pipeline quality — not just their activity volume — is being tracked, the incentive shifts toward better qualification and more strategic use of outreach time. This shift alone, without any change to the actual product or market, often produces meaningful improvement in conversion rates within one to two quarters.`,
      },
      {
        heading: 'Frequently Asked Questions',
        faq: [
          {
            q: 'How do we get started building a more structured sales approach?',
            a: 'Start by documenting your current best customers — what industry, what size, what role made the final decision. Use that pattern to define your ideal customer profile, then build a target list of 30 to 50 accounts that match it. That list is the foundation everything else is built on.',
          },
          {
            q: 'What channels work best for industrial B2B outreach?',
            a: 'A combination of LinkedIn, direct calling, and email works for most industrial contexts. The right mix depends on your specific buyer profile — senior operational leaders often respond better to calls, while procurement and engineering contacts are frequently more reachable through LinkedIn and email. Testing across channels and tracking response rates by role and sector will reveal your optimal mix.',
          },
          {
            q: 'How do we justify investment in a formal sales system to our leadership team?',
            a: 'Frame it in terms of pipeline visibility and forecast reliability. Most industrial companies cannot answer with confidence how many qualified conversations are happening per month and what percentage convert to proposals. A structured system answers those questions — and the ability to forecast revenue reliably has a direct value to business planning and resource allocation.',
          },
          {
            q: 'Is external support for B2B lead generation worth the cost for manufacturing companies?',
            a: 'When in-house capacity is insufficient to build and run a structured outreach system alongside delivery responsibilities, external support with genuine industrial domain knowledge can accelerate the pipeline significantly. The critical factor is that the external partner understands engineering and manufacturing sales contexts — generic digital marketing support rarely translates to industrial B2B outcomes.',
          },
        ],
      },
    ],
  };
}

export default function InsightsPost() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);

  useEffect(() => {
    if (post) {
      document.title = `${post.title} | MOTM Technologies Insights`;
    } else {
      document.title = 'Article Not Found | MOTM Technologies';
    }
    window.scrollTo(0, 0);
  }, [slug, post]);

  if (!post) {
    return (
      <div className="min-h-screen bg-[#0d1117] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-md"
        >
          <span className="text-[#cd3e2d] text-6xl font-['Urbanist',sans-serif] font-bold">404</span>
          <h1 className="mt-4 font-['Urbanist',sans-serif] font-semibold text-2xl text-white">
            Article Not Found
          </h1>
          <p className="mt-3 text-[#9ca3af] font-['Figtree',sans-serif] leading-relaxed">
            The article you are looking for does not exist or may have been moved.
          </p>
          <Link
            to="/insights"
            className="mt-8 inline-flex items-center gap-2 bg-[#cd3e2d] text-white px-6 py-3 rounded-xl font-['Figtree',sans-serif] font-medium hover:bg-[#d90a2c] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Insights
          </Link>
        </motion.div>
      </div>
    );
  }

  const relatedPosts = getRelatedPosts(post.slug, post.category);
  const PostIcon = post.icon || BookOpen;
  const imgSrc = post.image ? images[post.image] : undefined;
  const article = generateArticleBody(post);

  return (
    <div className="min-h-screen bg-[#0d1117]">
      {/* Hero Band */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-20 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          {imgSrc ? (
            <img
              src={imgSrc}
              alt={post.title}
              loading="lazy"
              className="w-full h-full object-cover opacity-25"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#1a2333] via-[#0d1117] to-[#0d1117]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0d1117]/60 via-[#0d1117]/80 to-[#0d1117]" />
          {/* Blueprint grid */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                'linear-gradient(#e2e2e5 1px, transparent 1px), linear-gradient(90deg, #e2e2e5 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2 text-sm text-[#9ca3af] font-['Figtree',sans-serif] mb-8"
            aria-label="Breadcrumb"
          >
            <Link
              to="/insights"
              className="hover:text-[#cd3e2d] transition-colors flex items-center gap-1"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Insights
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#4a4a55]" />
            <span className="text-white/70 truncate max-w-[300px]">{post.title}</span>
          </motion.nav>

          {/* Category tag */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
          >
            <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.2em] uppercase font-medium text-[#cd3e2d] border border-[#cd3e2d]/30 bg-[#cd3e2d]/10 rounded-full px-3 py-1 font-['Outfit',sans-serif]">
              <Tag className="h-3 w-3" />
              {post.category}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 font-['Urbanist',sans-serif] font-bold tracking-[-0.02em] text-[clamp(2rem,4vw,3.2rem)] leading-[1.1] text-white max-w-3xl"
          >
            {post.title}
          </motion.h1>

          {/* Excerpt */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-4 text-[#9ca3af] font-['Figtree',sans-serif] text-lg leading-relaxed max-w-2xl"
          >
            {post.excerpt}
          </motion.p>

          {/* Meta row */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="mt-6 flex flex-wrap items-center gap-5 text-sm text-[#9ca3af] font-['Figtree',sans-serif]"
          >
            <span className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#cd3e2d]" />
              {post.date}
            </span>
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#cd3e2d]" />
              {post.readTime}
            </span>
            <span className="flex items-center gap-2">
              <PostIcon className="h-4 w-4 text-[#cd3e2d]" />
              MOTM Technologies
            </span>
          </motion.div>

          {/* Hairline divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-10 h-px bg-gradient-to-r from-[#cd3e2d]/50 via-white/10 to-transparent origin-left"
          />
        </div>
      </section>

      {/* Content + Sidebar */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12 lg:gap-16">
          {/* Main Article */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="min-w-0"
          >
            {article.sections.map((section, idx) => {
              if (section.faq) {
                return (
                  <div key={idx} className="mt-12">
                    <h2 className="font-['Urbanist',sans-serif] font-bold text-2xl text-white tracking-[-0.01em] mb-6">
                      {section.heading}
                    </h2>
                    <div className="space-y-4">
                      {section.faq.map((item, faqIdx) => (
                        <motion.div
                          key={faqIdx}
                          initial={{ opacity: 0, y: 12 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: faqIdx * 0.07 }}
                          className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                        >
                          <h3 className="font-['Urbanist',sans-serif] font-semibold text-base text-white mb-2">
                            {item.q}
                          </h3>
                          <p className="text-[#9ca3af] font-['Figtree',sans-serif] text-sm leading-relaxed">
                            {item.a}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <div key={idx} className="mt-10">
                  <motion.h2
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45 }}
                    className="font-['Urbanist',sans-serif] font-bold text-2xl text-white tracking-[-0.01em] mb-4 flex items-start gap-3"
                  >
                    <span className="mt-1 flex-shrink-0 w-1 h-6 rounded-full bg-[#cd3e2d]" />
                    {section.heading}
                  </motion.h2>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: 0.08 }}
                    className="space-y-4"
                  >
                    {section.body.split('\n\n').map((para, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-[#c8cdd6] font-['Figtree',sans-serif] text-base leading-[1.75] max-w-[70ch]"
                      >
                        {para}
                      </p>
                    ))}
                  </motion.div>
                </div>
              );
            })}

            {/* Back to Insights */}
            <div className="mt-16 pt-8 border-t border-white/10">
              <Link
                to="/insights"
                className="inline-flex items-center gap-2 text-[#cd3e2d] font-['Figtree',sans-serif] font-medium hover:gap-3 transition-all"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to All Insights
              </Link>
            </div>
          </motion.article>

          {/* Sidebar */}
          <aside className="lg:sticky lg:top-28 lg:self-start space-y-8">
            {/* Related Posts */}
            {relatedPosts.length > 0 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <span className="text-[10px] tracking-[0.2em] uppercase font-medium text-[#9ca3af] font-['Outfit',sans-serif]">
                  Related Articles
                </span>
                <div className="mt-4 space-y-4">
                  {relatedPosts.map((related) => (
                    <RelatedPostCard key={related.slug} post={related} />
                  ))}
                </div>
              </motion.div>
            )}

            {/* Lead Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="rounded-2xl border border-[#cd3e2d]/20 bg-[#cd3e2d]/5 p-6"
            >
              <span className="text-[10px] tracking-[0.2em] uppercase font-medium text-[#cd3e2d] font-['Outfit',sans-serif]">
                Free Strategy Call
              </span>
              <h3 className="mt-2 font-['Urbanist',sans-serif] font-semibold text-lg text-white leading-snug">
                Build a Predictable B2B Pipeline
              </h3>
              <p className="mt-2 text-sm text-[#9ca3af] font-['Figtree',sans-serif] leading-relaxed">
                Book your free strategy call and see how MOTM helps engineering and manufacturing companies generate qualified opportunities.
              </p>
              <div className="mt-5">
                <LeadForm compact />
              </div>
            </motion.div>

            {/* Category Badge */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <span className="text-[10px] tracking-[0.2em] uppercase font-medium text-[#9ca3af] font-['Outfit',sans-serif]">
                About MOTM Technologies
              </span>
              <p className="mt-3 text-sm text-[#9ca3af] font-['Figtree',sans-serif] leading-relaxed">
                MOTM Technologies is a B2B growth partner for engineering and manufacturing companies, combining strategy, execution, and omnichannel outreach to generate qualified opportunities for 140+ businesses.
              </p>
              <Link
                to="/about"
                className="mt-4 inline-flex items-center gap-1.5 text-[#cd3e2d] text-sm font-['Figtree',sans-serif] font-medium hover:gap-2.5 transition-all"
              >
                Learn More
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </motion.div>
          </aside>
        </div>
      </section>
    </div>
  );
}