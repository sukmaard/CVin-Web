export default function Template2({ data }) {
  const { personalData, education, experience, skills, profileSummary } = data;

  return (
    <div className="bg-white p-8 max-w-4xl mx-auto" id="cv-template">
      <div className="grid grid-cols-3 gap-6">
        {/* Sidebar */}
        <div className="col-span-1 bg-gray-800 text-white p-6 -ml-8 -my-8 rounded-l-lg min-h-full">
          {personalData?.photo ? (
            <img 
              src={personalData.photo} 
              alt="Foto" 
              className="w-28 h-28 rounded-full mx-auto mb-6 object-cover border-2 border-gray-600"
            />
          ) : (
            <div className="w-28 h-28 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mx-auto mb-6 flex items-center justify-center text-4xl font-bold">
              {personalData.fullName?.charAt(0) || '?'}
            </div>
          )}
          
          <div className="mb-6">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Kontak</h3>
            <p className="text-sm break-all">{personalData.email || '-'}</p>
            <p className="text-sm">{personalData.phone || '-'}</p>
            <p className="text-sm">{personalData.address || '-'}</p>
          </div>

          {education && education.length > 0 && education.some(e => e.institution) && (
            <div className="mb-6">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Pendidikan</h3>
              {education.filter(e => e.institution).map((edu, index) => (
                <div key={index} className="mb-2">
                  <p className="text-sm font-medium">{edu.institution}</p>
                  <p className="text-xs text-gray-400">{edu.major}</p>
                  <p className="text-xs text-gray-400">{edu.year}</p>
                </div>
              ))}
            </div>
          )}

          {skills && skills.length > 0 && (
            <div className="mb-6">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Keahlian</h3>
              <div className="flex flex-wrap gap-1">
                {skills.map((skill, index) => (
                  <span key={index} className="text-xs bg-gray-700 px-2 py-1 rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Main Content */}
        <div className="col-span-2">
          <h1 className="text-4xl font-bold text-gray-900 mb-1">{personalData.fullName || 'Nama Lengkap'}</h1>
          <p className="text-xl text-blue-500 font-medium mb-4">{personalData.jobTitle || 'Job Title'}</p>

          {profileSummary && (
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-3 border-b-2 border-blue-500 pb-1 inline-block">Ringkasan Profil</h2>
              <p className="text-gray-600">{profileSummary}</p>
            </div>
          )}

          {experience && experience.length > 0 && experience.some(e => e.company) && (
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-3 border-b-2 border-blue-500 pb-1 inline-block">Pengalaman Kerja</h2>
              {experience.filter(e => e.company).map((exp, index) => (
                <div key={index} className="mb-4">
                  <div className="flex justify-between items-start">
                    <h3 className="text-lg font-semibold text-gray-900">{exp.position}</h3>
                    <span className="text-sm text-gray-500">{exp.startDate} - {exp.endDate}</span>
                  </div>
                  <p className="text-blue-500 font-medium">{exp.company}</p>
                  {exp.description && <p className="text-gray-600 mt-1">{exp.description}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}