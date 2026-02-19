import React from "react";
import ContactInfo from "../../components/common/ContactInfo";
import { BsDot } from "react-icons/bs";
import { Link } from "react-router";
import Breadcrumb from "../../components/common/Breadcrumb";

const disclaimerData = [
  {
    title: "Disclaimer",
    paragraphs: ["Last updated: June 11, 2025"],
  },

  {
    title: "Interpretation and Definitions",
    subTitle: "Interpretation",
    paragraphs: [
      "The words of which the initial letter is capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.",
    ],
  },

  {
    subTitle: "Definitions",
    paragraphs: ["For the purposes of this Disclaimer:"],
    offerings: [
      <>
        <strong>Company</strong> (referred to as either "the Company", "We",
        "Us" or "Our" in this Disclaimer) refers to Rustic Fire , LLC, 2810 N
        CHURCH ST., #797810, WILMINGTON, DE 19802
      </>,
      <>
        <strong>Service</strong> refers to the Website.
      </>,
      <>
        <strong>You</strong> means the individual accessing the Service, or the
        company, or other legal entity on behalf of which such individual is
        accessing or using the Service, as applicable.
      </>,
      <>
        <strong>Website</strong> refers to Rustic Fire, accessible from{" "}
        <Link
          className="hover:text-primary duration-300"
          to="https://Unitedfireplaces.com"
        >
          Unitedfireplaces.com
        </Link>
      </>,
    ],
  },

  {
    title: "Disclaimer",
    paragraphs: [
      "The information contained on the Service is for general information purposes only.",
      "The Company assumes no responsibility for errors or omissions in the contents of the Service.",
      "In no event shall the Company be liable for any special, direct, indirect, consequential, or incidental damages or any damages whatsoever, whether in an action of contract, negligence or other tort, arising out of or in connection with the use of the Service or the contents of the Service. The Company reserves the right to make additions, deletions, or modifications to the contents on the Service at any time without prior notice.",
      "The Company does not warrant that the Service is free of viruses or other harmful components.",
    ],
  },

  {
    title: "External Links Disclaimer",
    paragraphs: [
      "The Service may contain links to external websites that are not provided or maintained by or in any way affiliated with the Company.",
      "Please note that the Company does not guarantee the accuracy, relevance, timeliness, or completeness of any information on these external websites.",
    ],
  },

  {
    title: "Advertising Disclaimer",
    paragraphs: [
      "Third party advertisements and links to third party websites may also appear while using the Service. The Company does not make any representation as to the accuracy or suitability of any of the information contained in those advertisements or websites and does not accept any responsibility or liability for the conduct or content of those advertisements and websites and the offerings made by the third-parties.",
      "Third party advertisements and links to other websites where goods or services are advertised are not endorsements or recommendations by the Company of the third party sites, goods or services. The Company takes no responsibility for the content of the ads, promises made, or the quality/reliability of the products or services offered in all advertisements.",
    ],
  },

  {
    title: "Errors and Omissions Disclaimer",
    paragraphs: [
      "The information given by the Service is for general guidance on matters of interest only. Even if the Company takes every precaution to ensure that the content of the Service is both current and accurate, errors can occur. Plus, given the changing nature of laws, rules and regulations, there may be delays, omissions or inaccuracies in the information contained on the Service.",
      "The Company is not responsible for any errors or omissions, or for the results obtained from the use of this information.",
    ],
  },

  {
    title: "Fair Use Disclaimer",
    paragraphs: [
      "The Company may use copyrighted material which has not always been specifically authorized by the copyright owner. The Company is making such material available for criticism, comment, news reporting, teaching, scholarship, or research.",
      'The Company believes this constitutes a "fair use" of any such copyrighted material as provided for in section 107 of the United States Copyright law.',
      "If You wish to use copyrighted material from the Service for your own purposes that go beyond fair use, You must obtain permission from the copyright owner.",
    ],
  },

  {
    title: "Views Expressed Disclaimer",
    paragraphs: [
      "The Service may contain views and opinions which are those of the authors and do not necessarily reflect the official policy or position of any other author, agency, organization, employer or company, including the Company.",
      "Comments published by users are their sole responsibility and the users will take full responsibility, liability and blame for any libel or litigation that results from something written in or as a direct result of something written in a comment. The Company is not liable for any comment published by users and reserves the right to delete any comment for any reason whatsoever.",
    ],
  },

  {
    title: "No Responsibility Disclaimer",
    paragraphs: [
      "The information on the Service is provided with the understanding that the Company is not herein engaged in rendering legal, accounting, tax, or other professional advice and services. As such, it should not be used as a substitute for consultation with professional accounting, tax, legal or other competent advisers.",
      "In no event shall the Company or its suppliers be liable for any special, incidental, indirect, or consequential damages whatsoever arising out of or in connection with your access or use or inability to access or use the Service.",
    ],
  },

  {
    title: '"Use at Your Own Risk" Disclaimer',
    paragraphs: [
      'All information in the Service is provided "as is", with no guarantee of completeness, accuracy, timeliness or of the results obtained from the use of this information, and without warranty of any kind, express or implied, including, but not limited to warranties of performance, merchantability and fitness for a particular purpose.',
      "The Company will not be liable to You or anyone else for any decision made or action taken in reliance on the information given by the Service or for any consequential, special or similar damages, even if advised of the possibility of such damages.",
    ],
  },
];

// Reusable component
const Section = ({ title, subTitle, children }) => (
  <section className="mb-12">
    {title && (
      <h2 className="md:text-2xl text-xl font-bold text-gray-900 mb-4">
        {title}
      </h2>
    )}
    {subTitle && (
      <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-3">
        {subTitle}
      </h3>
    )}
    <div className="text-sm md:text-base max-w-none leading-7 text-gray-700 space-y-4">
      {children}
    </div>
  </section>
);

const OfferingItem = ({ text }) => (
  <li className="flex items-start">
    <BsDot className="w-5 h-5 mr-2 mt-1 shrink-0" />
    <span>{text}</span>
  </li>
);

export default function DisclaimerPage() {
  return (
    <div className="mx-auto w-11/12 2xl:w-9/12 py-8 md:py-12">
      <Breadcrumb />

      <div className="py-10">
        <header className="flex items-center flex-col mb-10">
          <h1 className="md:text-5xl text-3xl md:pb-3 border-b-4 w-fit border-primary font-bold">
            Disclaimer
          </h1>
        </header>

        <div>
          {disclaimerData.map((item, index) => (
            <Section key={index} title={item.title} subTitle={item.subTitle}>
              {/* paragraphs */}
              {item.paragraphs &&
                item.paragraphs.map((p, pIndex) => <p key={pIndex}>{p}</p>)}

              {/* offerings */}
              {item.offerings && (
                <ul className="list-none p-0 space-y-3 mt-6">
                  {item.offerings.map((offer, oIndex) => (
                    <OfferingItem key={oIndex} text={offer} />
                  ))}
                </ul>
              )}

              {/* after text */}
              {item.afterText &&
                item.afterText.map((text, atIndex) => (
                  <p key={atIndex}>{text}</p>
                ))}

              {/* sub offerings */}
              {item.subOfferings && (
                <ul className="list-none p-0 space-y-1 mt-6 ml-4">
                  {item.subOfferings.map((subOffer, soIndex) => (
                    <OfferingItem key={soIndex} text={subOffer} />
                  ))}
                </ul>
              )}

              {/* final paragraphs */}
              {item.finalParagraphs &&
                item.finalParagraphs.map((fp, fpIndex) => (
                  <p key={fpIndex}>{fp}</p>
                ))}
            </Section>
          ))}

          <ContactInfo />
        </div>
      </div>
    </div>
  );
}
