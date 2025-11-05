const Why: React.FC = () => {
  return (
    <section id="why" className="bg-gradient-to-br from-teal-50 to-white w-full mx-auto py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Enhanced Header */}
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-teal-600 to-teal-400 bg-clip-text ">
            Why
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-teal-400 to-teal-300 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Main Content Card */}
        <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-teal-100 relative">
          {/* Decorative Quote Marks */}
          <div className="absolute -top-4 -left-4 w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">"</span>
          </div>
          
          <div className="text-center">
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8">
              <span className="text-teal-500 font-bold">"</span>
              The question is <span className="font-semibold text-teal-600">"why not"</span>. 
              The sense of community comes with kind gestures of offering what 
              you can from a good place. You never know what treasure is coming 
              with the next commit, but you know inherently to treasure each and 
              every single one no matter the outcome.
              <span className="text-teal-500 font-bold">"</span>
            </p>

            {/* Enhanced Author Section */}
            <div className="flex items-center justify-center space-x-4 p-4 bg-teal-50 rounded-lg border border-teal-200">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-400 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">AP</span>
                </div>
              </div>
              
              <div className="text-left">
                <h4 className="font-bold text-teal-700 text-lg">Aryse Pagano</h4>
                <p className="text-teal-600 text-sm">Project Owner</p>
              </div>
            </div>
          </div>

          {/* Bottom decorative element */}
          <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-teal-300 rounded-full opacity-50"></div>
        </div>

        {/* Subtle background elements */}
        <div className="flex justify-center space-x-8 mt-12 opacity-40">
          <div className="w-3 h-3 bg-teal-400 rounded-full animate-bounce"></div>
          <div className="w-3 h-3 bg-teal-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
          <div className="w-3 h-3 bg-teal-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
        </div>
      </div>
    </section>
  );
};

export default Why;