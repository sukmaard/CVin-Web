export default function Template8({ data }) {
  const { personalData, education, experience, skills, profileSummary } = data;

  return (
    <div className="bg-slate-100 p-8 max-w-4xl mx-auto" id="cv-template">
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        {/* Top bar */}
        <div className="bg-slate-800 text-white p-6">
          <div className="flex items-center gap-4">
            {personalData?.photo && (
              <img 
                src={personalData.photo} 
                alt="Foto" 
                className="w-16 h-16 rounded-full object-cover border-2 border-slate-600"
              />
            )}
            <div>
              <h1 className="text-3xl font-bold">{personalData.fullName || 'Nama Lengkap'}</h1>
              <p className="text-slate-300">{personalData.jobTitle || 'Job Title'}</p>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="flex gap-4 text-sm text-slate-600 mb-4">
            <span>📧 {personalData.email || '-'}</span>
            <span>📞 {personalData.phone || '-'}</span>
            <span>📌 {personalData.address || '-'}</span>
          </div>

          {profileSummary && (
            <div className="mb-6 p-4 bg-slate-50 rounded-lg border-l-4 border-slate-800">
              <p className="text-gray-700">{profileSummary}</p>
            </div>
          )}

          {experience && experience.length > 0 && experience.some(e => e.company) && (
            <div className="mb-6">
              <h2 className="text-xl font-bold text-slate-800 mb-3">Pengalaman Kerja</h2>
              {experience.filter(e => e.company).map((exp, index) => (
                <div key={index} className="mb-3 border-b border-slate-200 pb-3">
                  <h3 className="font-semibold text-gray-900">{exp.position}</h3>
                  <p className="text-slate-600 text-sm">{exp.company} • {exp.startDate} - {exp.endDate}</p>
                  {exp.description && <p className="text-gray-600 text-sm mt-1">{exp.description}</p>}
                </div>
              ))}
            </div>
          )}

          {education && education.length > 0 && education.some(e => e.institution) && (
            <div className="mb-6">
              <h2 className="text-xl font-bold text-slate-800 mb-3">Pendidikan</h2>
              {education.filter(e => e.institution).map((edu, index) => (
                <div key={index} className="mb-2 border-b border-slate-200 pb-2">
                  <h3 className="font-semibold text-gray-900">{edu.institution}</h3>
                  <p className="text-slate-600 text-sm">{edu.major} • {edu.year}</p>
                </div>
              ))}
            </div>
          )}

          {skills && skills.length > 0 && (
            <div className="mb-6">
              <h2 className="text-xl font-bold text-slate-800 mb-3">Keahlian</h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <span key={index} className="bg-slate-200 text-slate-700 px-3 py-1 rounded text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}