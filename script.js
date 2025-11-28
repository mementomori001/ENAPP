// 【単語データ】
const wordData = {
    '初級': [
        // --- 既存の150題 (1〜150) ---
        { word: 'acquire', meaning: '習得する', pronunciation: '/əˈwaɪər/', example: 'She is working hard to acquire new skills.' },
        { word: 'establish', meaning: '設立する', pronunciation: '/ɪˈstæblɪʃ/', example: 'The school was established in 1950.' },
        { word: 'approach', meaning: '近づく、取り組み方', pronunciation: '/əˈproʊtʃ/', example: 'We need a new approach to solve this problem.' },
        { word: 'determine', meaning: '決定する', pronunciation: '/dɪˈtɜːrmɪn/', example: 'The test will determine his success.' },
        { word: 'maintain', meaning: '維持する', pronunciation: '/meɪnˈteɪn/', example: 'It is hard to maintain a perfect score.' },
        { word: 'concern', meaning: '心配、関心事', pronunciation: '/kənˈsɜːrn/', example: 'Environmental concern is growing worldwide.' },
        { word: 'involve', meaning: '関与する', pronunciation: '/ɪnˈvɑːlv/', example: 'The research involves many different fields.' },
        { word: 'suggest', meaning: '提案する、示唆する', pronunciation: '/səˈdʒest/', example: 'Can you suggest a good restaurant?' },
        { word: 'regard', meaning: '見なす、敬意', pronunciation: '/rɪˈɡɑːrd/', example: 'He is highly regarded by his colleagues.' },
        { word: 'provide', meaning: '提供する', pronunciation: '/prəˈvaɪd/', example: 'The company provides excellent service.' },
        { word: 'assume', meaning: '仮定する、引き受ける', pronunciation: '/əˈsuːm/', example: 'I assume you are correct.' },
        { word: 'compare', meaning: '比較する', pronunciation: '/kəmˈper/', example: 'Let\'s compare the two options.' },
        { word: 'require', meaning: '要求する', pronunciation: '/rɪˈwaɪər/', example: 'The job requires strong communication skills.' },
        { word: 'indicate', meaning: '示す', pronunciation: '/ˈɪndɪkeɪt/', example: 'The map indicates the shortest route.' },
        { word: 'achieve', meaning: '達成する', pronunciation: '/əˈtʃiːv/', example: 'She managed to achieve all her goals.' },
        { word: 'oppose', meaning: '反対する', pronunciation: '/əˈpoʊz/', example: 'Many people oppose the new law.' },
        { word: 'commit', meaning: '専念する、犯す', pronunciation: '/kəˈmɪt/', example: 'He committed to finishing the project on time.' },
        { word: 'distinguish', meaning: '区別する', pronunciation: '/dɪˈstɪŋɡwɪʃ/', example: 'It is hard to distinguish the twins.' },
        { word: 'interpret', meaning: '解釈する', pronunciation: '/ɪnˈtɜːrprət/', example: 'How do you interpret this poem?' },
        { word: 'sustain', meaning: '持続させる、支える', pronunciation: '/səˈsteɪn/', example: 'The economy needs to sustain growth.' },
        { word: 'potential', meaning: '潜在的な', pronunciation: '/pəˈtenʃəl/', example: 'He has great potential as a leader.' },
        { word: 'evidence', meaning: '証拠', pronunciation: '/ˈevɪdəns/', example: 'There is no evidence to support the claim.' },
        { word: 'concept', meaning: '概念', pronunciation: '/ˈkɑːnsept/', example: 'It is a difficult concept to grasp.' },
        { word: 'theory', meaning: '理論', pronunciation: '/ˈθiːəri/', example: 'The theory was proven false by the experiment.' },
        { word: 'feature', meaning: '特徴', pronunciation: '/ˈfiːtʃər/', example: 'A key feature of the new model is its battery life.' },
        { word: 'method', meaning: '方法', pronunciation: '/ˈmeθəd/', example: 'We adopted a new teaching method.' },
        { word: 'option', meaning: '選択肢', pronunciation: '/ˈɑːpʃən/', example: 'You have two options: stay or leave.' },
        { word: 'resource', meaning: '資源', pronunciation: '/ˈriːsɔːrs/', example: 'We must conserve natural resources.' },
        { word: 'structure', meaning: '構造', pronunciation: '/ˈstrʌktʃər/', example: 'The structure of the building is complex.' },
        { word: 'volume', meaning: '量、体積', pronunciation: '/ˈvɑːljuːm/', example: 'The volume of traffic increased rapidly.' },
        { word: 'factor', meaning: '要因', pronunciation: '/ˈfæktər/', example: 'Stress is a major factor in illness.' },
        { word: 'impact', meaning: '影響、衝撃', pronunciation: '/ˈɪmpækt/', example: 'His speech had a huge impact on the audience.' },
        { word: 'perspective', meaning: '視点', pronunciation: '/pərˈspektɪv/', example: 'Try to see the issue from a different perspective.' },
        { word: 'previous', meaning: '以前の', pronunciation: '/ˈpriːviəs/', example: 'The previous owner of this car was a doctor.' },
        { word: 'crucial', meaning: '極めて重要な', pronunciation: '/ˈkruːʃl/', example: 'Timing is crucial for this operation.' },
        { word: 'flexible', meaning: '柔軟な', pronunciation: '/ˈfleksəbl/', example: 'The schedule is flexible, so we can adjust it.' },
        { word: 'essential', meaning: '不可欠な', pronunciation: '/ɪnˈsenʃl/', example: 'Water is essential for life.' },
        { word: 'diverse', meaning: '多様な', pronunciation: '/daɪˈvɜːrs/', example: 'The city has a diverse population.' },
        { word: 'efficient', meaning: '効率的な', pronunciation: '/ɪˈfɪʃnt/', example: 'The new system is more efficient than the old one.' },
        { word: 'specific', meaning: '具体的な', pronunciation: '/spəˈsɪfɪk/', example: 'Can you give me a specific example?' },
        { word: 'unique', meaning: '特有の、唯一の', pronunciation: '/juːˈniːk/', example: 'Each person has a unique fingerprint.' },
        { word: 'valid', meaning: '有効な、妥当な', pronunciation: '/ˈvælɪd/', example: 'The ticket is valid for one month.' },
        { word: 'vast', meaning: '広大な、莫大な', pronunciation: '/væst/', example: 'The ocean is a vast expanse of water.' },
        { word: 'typical', meaning: '典型的な', pronunciation: '/ˈtɪpɪkl/', example: 'This weather is typical for this season.' },
        { word: 'minor', meaning: '重要でない、少数の', pronunciation: '/ˈmaɪnər/', example: 'It was a minor error that was quickly corrected.' },
        { word: 'primary', meaning: '主要な、第一の', pronunciation: '/ˈpraɪmeri/', example: 'Education is the primary goal of the school.' },
        { word: 'ultimate', meaning: '究極の、最終的な', pronunciation: '/ˈʌltɪmət/', example: 'The ultimate purpose of the trip is relaxation.' },
        { word: 'visible', meaning: '目に見える', pronunciation: '/ˈvɪzəbl/', example: 'The stars were clearly visible last night.' },
        { word: 'widespread', meaning: '広範囲に及ぶ', pronunciation: '/ˈwaɪdspred/', example: 'The use of the internet is now widespread.' },
        { word: 'entire', meaning: '全体の', pronunciation: '/ɪnˈtaɪər/', example: 'He read the entire book in one day.' },
        { word: 'access', meaning: '利用する、接近', pronunciation: '/ˈækses/', example: 'You need a password to access the system.' },
        { word: 'adjust', meaning: '調整する、順応させる', pronunciation: '/əˈdʒʌst/', example: 'He had to adjust to the new climate quickly.' },
        { word: 'analyze', meaning: '分析する', pronunciation: '/ˈænəlaɪz/', example: 'Scientists analyze the data carefully.' },
        { word: 'conduct', meaning: '行う、指揮する', pronunciation: '/kənˈdʌkt/', example: 'The school will conduct a survey next week.' },
        { word: 'define', meaning: '定義する', pronunciation: '/dɪˈfaɪn/', example: 'It is hard to define true happiness.' },
        { word: 'derive', meaning: '引き出す、由来する', pronunciation: '/dɪˈraɪv/', example: 'The word "derive" comes from Latin.' },
        { word: 'illustrate', meaning: '説明する、挿絵を入れる', pronunciation: '/ˈɪləstreɪt/', example: 'The teacher used a story to illustrate the concept.' },
        { word: 'occur', meaning: '起こる', pronunciation: '/əˈkɜːr/', example: 'The accident occurred at midnight.' },
        { word: 'participate', meaning: '参加する', pronunciation: '/pɑːrˈtɪsɪpeɪt/', example: 'Everyone is encouraged to participate in the discussion.' },
        { word: 'respond', meaning: '応答する', pronunciation: '/rɪˈspɑːnd/', example: 'Please respond to the email as soon as possible.' },
        { word: 'shift', meaning: '変える、移動する', pronunciation: '/ʃɪft/', example: 'We need to shift our focus to the future.' },
        { word: 'transmit', meaning: '伝える、送信する', pronunciation: '/trænzˈmɪt/', example: 'The radio tower transmits signals across the country.' },
        { word: 'accompany', meaning: '同行する', pronunciation: '/əˈkʌmpəni/', example: 'The children were accompanied by their parents.' },
        { word: 'attribute', meaning: '〜のせいにする、特性', pronunciation: '/ˈætrɪbjuːt/', example: 'He attributes his success to hard work.' },
        { word: 'concentrate', meaning: '集中する', pronunciation: '/ˈkɑːnsntreɪt/', example: 'She tried to concentrate on her studies.' },
        { word: 'conflict', meaning: '対立、衝突', pronunciation: '/ˈkɑːnflɪkt/', example: 'There was a conflict between the two departments.' },
        { word: 'cooperate', meaning: '協力する', pronunciation: '/koʊˈɑːpəreɪt/', example: 'We must cooperate to finish the task.' },
        { word: 'generate', meaning: '生み出す、発生させる', pronunciation: '/ˈdʒenəreɪt/', example: 'The wind turbines generate electricity.' },
        { word: 'investigate', meaning: '調査する', pronunciation: '/ɪnˈvestɪɡeɪt/', example: 'The police are investigating the case.' },
        { word: 'modify', meaning: '修正する', pronunciation: '/ˈmɑːdɪfaɪ/', example: 'The design was modified slightly.' },
        { word: 'observe', meaning: '観察する', pronunciation: '/əbˈzɜːrv/', example: 'He likes to observe the stars at night.' },
        { word: 'reject', meaning: '拒否する', pronunciation: '/rɪˈdʒekt/', example: 'The committee rejected the proposal.' },
        { word: 'release', meaning: '解放する、発表する', pronunciation: '/rɪˈliːs/', example: 'The company will release a new product next month.' },
        { word: 'retain', meaning: '保持する', pronunciation: '/rɪˈteɪn/', example: 'The old building retains its original features.' },
        { word: 'substitute', meaning: '代わりになる、代用品', pronunciation: '/ˈsʌbstɪtuːt/', example: 'We can substitute milk with soy milk.' },
        { word: 'vary', meaning: '変化する', pronunciation: '/ˈveri/', example: 'Prices for the same item vary greatly.' },
        { word: 'alternative', meaning: '代わりの、代替案', pronunciation: '/ɔːlˈtɜːrnətɪv/', example: 'Is there an alternative route to the city?' },
        { word: 'aspect', meaning: '側面、観点', pronunciation: '/ˈæspekt/', example: 'We considered every aspect of the plan.' },
        { word: 'component', meaning: '構成要素', pronunciation: '/kəmˈpoʊnənt/', example: 'Safety is a key component of the design.' },
        { word: 'contrast', meaning: '対比', pronunciation: '/ˈkɑːntræst/', example: 'The contrast between the old and new cities is striking.' },
        { word: 'era', meaning: '時代', pronunciation: '/ˈɪrə/', example: 'We are living in the digital era.' },
        { word: 'instance', meaning: '事例', pronunciation: '/ˈɪnstəns/', example: 'For instance, consider the case of Japan.' },
        { word: 'layer', meaning: '層', pronunciation: '/ˈleɪər/', example: 'The cake has three different layers.' },
        { word: 'output', meaning: '生産高、出力', pronunciation: '/ˈaʊtpʊt/', example: 'The factory increased its output this year.' },
        { word: 'procedure', meaning: '手順', pronunciation: '/prəˈsiːdʒər/', example: 'Follow the correct procedure for logging in.' },
        { word: 'range', meaning: '範囲', pronunciation: '/reɪndʒ/', example: 'The prices range from ten to fifty dollars.' },
        { word: 'scheme', meaning: '計画、陰謀', pronunciation: '/skiːm/', example: 'They devised a new marketing scheme.' },
        { word: 'status', meaning: '地位、状況', pronunciation: '/ˈstætəs/', example: 'What is the current status of the project?' },
        { word: 'technique', meaning: '技術、手法', pronunciation: '/tekˈniːk/', example: 'He mastered the technique of painting.' },
        { word: 'code', meaning: '規範、暗号', pronunciation: '/koʊd/', example: 'The company follows a strict code of ethics.' },
        { word: 'dimension', meaning: '側面、次元', pronunciation: '/dɪˈmenʃn/', example: 'We need to look at the problem from a new dimension.' },
        { word: 'fund', meaning: '資金', pronunciation: '/fʌnd/', example: 'The project ran out of funds.' },
        { word: 'guarantee', meaning: '保証', pronunciation: '/ˌɡærənˈtiː/', example: 'The product comes with a two-year guarantee.' },
        { word: 'margin', meaning: '余白、差', pronunciation: '/ˈmɑːrdʒɪn/', example: 'He won the race by a narrow margin.' },
        { word: 'notion', meaning: '概念、考え', pronunciation: '/ˈnoʊʃn/', example: 'He has a strange notion about time travel.' },
        { word: 'parameter', meaning: '媒介変数、範囲', pronunciation: '/pəˈræmɪtər/', example: 'The decision was made within strict parameters.' },
        { word: 'regime', meaning: '政権、体制', pronunciation: '/reɪˈʒiːm/', example: 'The new regime promises reforms.' },
        { word: 'sum', meaning: '合計、要約', pronunciation: '/sʌm/', example: 'The sum of two plus two is four.' },
        { word: 'uniform', meaning: '均一の、制服', pronunciation: '/ˈjuːnɪfɔːrm/', example: 'All students must wear a school uniform.' },
        { word: 'conventional', meaning: '従来の、型にはまった', pronunciation: '/kənˈvenʃənl/', example: 'She chose a conventional wedding dress.' },
        { word: 'definite', meaning: '明確な', pronunciation: '/ˈdefɪnət/', example: 'We need a definite answer by tomorrow.' },
        { word: 'global', meaning: '世界的な', pronunciation: '/ˈɡloʊbl/', example: 'Climate change is a global issue.' },
        { word: 'internal', meaning: '内部の', pronunciation: '/ɪnˈtɜːrnl/', example: 'The company is undergoing internal changes.' },
        { word: 'legal', meaning: '合法の', pronunciation: '/ˈliːɡl/', example: 'You must seek legal advice before signing.' },
        { word: 'moral', meaning: '道徳的な', pronunciation: '/ˈmɔːrəl/', example: 'The story teaches a valuable moral lesson.' },
        { word: 'negative', meaning: '否定的な', pronunciation: '/ˈneɡətɪv/', example: 'The test result was thankfully negative.' },
        { word: 'random', meaning: '無作為の', pronunciation: '/ˈrændəm/', example: 'The samples were selected at random.' },
        { word: 'stable', meaning: '安定した', pronunciation: '/ˈsteɪbl/', example: 'The economy has remained stable.' },
        { word: 'subjective', meaning: '主観的な', pronunciation: '/səbˈdʒektɪv/', example: 'Beauty is often subjective.' },
        { word: 'accommodate', meaning: '収容する、便宜を図る', pronunciation: '/əˈkɑːmədeɪt/', example: 'The hotel can accommodate 200 guests.' },
        { word: 'compensate', meaning: '補償する', pronunciation: '/ˈkɑːmpenseɪt/', example: 'The company compensated him for his injury.' },
        { word: 'designate', meaning: '指定する', pronunciation: '/ˈdezɪɡneɪt/', example: 'This area is designated as a no-smoking zone.' },
        { word: 'eliminate', meaning: '排除する', pronunciation: '/ɪˈlɪmɪneɪt/', example: 'We need to eliminate all errors.' },
        { word: 'integrate', meaning: '統合する', pronunciation: '/ˈɪntɪɡreɪt/', example: 'They tried to integrate the new staff into the team.' },
        { word: 'maximize', meaning: '最大化する', pronunciation: '/ˈmæksɪmaɪz/', example: 'We need to maximize our profits.' },
        { word: 'prohibit', meaning: '禁止する', pronunciation: '/prəˈhɪbɪt/', example: 'Smoking is prohibited in public areas.' },
        { word: 'resolve', meaning: '解決する', pronunciation: '/rɪˈzɑːlv/', example: 'They hope to resolve the dispute peacefully.' },
        { word: 'specialize', meaning: '専門とする', pronunciation: '/ˈspeʃəlaɪz/', example: 'She specializes in environmental law.' },
        { word: 'undergo', meaning: '経験する、受ける', pronunciation: '/ˌʌndərˈɡoʊ/', example: 'The building will undergo major renovations.' },
        { word: 'abstract', meaning: '抽象的な', pronunciation: '/ˈæbstrækt/', example: 'Art can often be very abstract.' },
        { word: 'accurate', meaning: '正確な', pronunciation: '/ˈækjərət/', example: 'We need to ensure the data is accurate.' },
        { word: 'collective', meaning: '集合的な', pronunciation: '/kəˈlektɪv/', example: 'This was a collective effort by the team.' },
        { word: 'domain', meaning: '領域、領土', pronunciation: '/doʊˈmeɪn/', example: 'The subject is outside my domain of expertise.' },
        { word: 'explicit', meaning: '明確な', pronunciation: '/ɪkˈsplɪsɪt/', example: 'He gave explicit instructions on how to proceed.' },
        { word: 'initial', meaning: '最初の', pronunciation: '/ɪnˈɪʃl/', example: 'The initial cost was higher than expected.' },
        { word: 'principal', meaning: '主要な、校長', pronunciation: '/ˈprɪnsəpl/', example: 'The principal reason for the trip was research.' },
        { word: 'subsequent', meaning: 'その後の', pronunciation: '/ˈsʌbsɪkwənt/', example: 'The subsequent events confirmed his fears.' },
        { word: 'technical', meaning: '専門的な、技術的な', pronunciation: '/ˈteknɪkl/', example: 'The report contains a lot of technical jargon.' },
        { word: 'validity', meaning: '妥当性、有効性', pronunciation: '/vəˈlɪdəti/', example: 'We questioned the validity of his claims.' },
        { word: 'allocate', meaning: '割り当てる', pronunciation: '/ˈæləkeɪt/', example: 'The budget was allocated to different departments.' },
        { word: 'cease', meaning: 'やめる、終わる', pronunciation: '/siːs/', example: 'The company decided to cease operations immediately.' },
        { word: 'consult', meaning: '相談する', pronunciation: '/kənˈsʌlt/', example: 'You should consult a doctor about your symptoms.' },
        { word: 'dispute', meaning: '論争、異議を唱える', pronunciation: '/dɪˈspjʊt/', example: 'The dispute was finally settled in court.' },
        { word: 'expand', meaning: '拡大する', pronunciation: '/ɪkˈspænd/', example: 'The business plans to expand into Europe.' },
        { word: 'integrate', meaning: '統合する', pronunciation: '/ˈɪntɪɡreɪt/', example: 'Integrate the new system with the existing software.' },
        { word: 'mediate', meaning: '仲介する', pronunciation: '/ˈmiːdieɪt/', example: 'The UN was asked to mediate the peace talks.' },
        { word: 'persist', meaning: '固執する、持続する', pronunciation: '/pərˈsɪst/', example: 'If the pain persists, see a specialist.' },
        { word: 'sequence', meaning: '順序、連続', pronunciation: '/ˈsiːkwəns/', example: 'The events happened in quick sequence.' },
        { word: 'transform', meaning: '変形させる', pronunciation: '/trænsˈfɔːrm/', example: 'Technology continues to transform the industry.' },
        { word: 'utilize', meaning: '利用する', pronunciation: '/ˈjuːtəlaɪz/', example: 'The team must utilize all available resources.' },
        { word: 'analogy', meaning: '類推、類似', pronunciation: '/əˈnælədʒi/', example: 'He drew an analogy between the brain and a computer.' },
        { word: 'bias', meaning: '偏見', pronunciation: '/ˈbaɪəs/', example: 'The study was criticized for its inherent bias.' },
        { word: 'capacity', meaning: '能力、収容力', pronunciation: '/kəˈpæsəti/', example: 'The stadium has a capacity of 50,000 people.' },
        { word: 'deduction', meaning: '控除、推論', pronunciation: '/dɪˈdʌkʃn/', example: 'His deduction was based on careful observation.' },
        { word: 'ideology', meaning: 'イデオロギー、思想', pronunciation: '/ˌaɪdiˈɑːlədʒi/', example: 'The two countries have different political ideologies.' },
        { word: 'innovation', meaning: '革新', pronunciation: '/ˌɪnəˈveɪʃn/', example: 'The company is known for its technological innovation.' },
        { word: 'mechanism', meaning: '機構、仕組み', pronunciation: '/ˈmekənɪzəm/', example: 'The clock has a complex internal mechanism.' },
        { word: 'protocol', meaning: '議定書、規約', pronunciation: '/ˈproʊtəkɔːl/', example: 'We must adhere to the official protocol.' },
        { word: 'sphere', meaning: '球、領域', pronunciation: '/sfɪr/', example: 'He is influential in the political sphere.' },
        { word: 'status', meaning: '地位、状況', pronunciation: '/ˈstætəs/', example: 'What is the current status of the negotiation?' },
        { word: 'summit', meaning: '頂上、首脳会議', pronunciation: '/ˈsʌmɪt/', example: 'The leaders met for a global summit.' },
        { word: 'text', meaning: '本文、教科書', pronunciation: '/tekst/', example: 'Read the text carefully before answering.' },
        { word: 'transfer', meaning: '転送する、異動させる', pronunciation: '/trænsˈfɜːr/', example: 'Transfer the money to my account.' },
        { word: 'ultimate', meaning: '究極の、最終的な', pronunciation: '/ˈʌltɪmət/', example: 'The ultimate goal is peace.' },
        { word: 'underlie', meaning: '根底にある', pronunciation: '/ˌʌndərˈlaɪ/', example: 'The desire for profit underlies all his actions.' },
        { word: 'consume', meaning: '消費する', pronunciation: '/kənˈsuːm/', example: 'The engine consumes too much fuel.' },
        { word: 'dispose', meaning: '処分する', pronunciation: '/dɪˈspoʊz/', example: 'You must dispose of hazardous waste properly.' },
        { word: 'exceed', meaning: '超える', pronunciation: '/ɪkˈsiːd/', example: 'The cost will not exceed the budget.' },
        { word: 'impose', meaning: '課す、押し付ける', pronunciation: '/ɪmˈpoʊz/', example: 'The government imposed new taxes.' },
        { word: 'interact', meaning: '交流する', pronunciation: '/ˌɪntərˈækt/', example: 'The teacher encourages students to interact.' },
        { word: 'perceive', meaning: '知覚する', pronunciation: '/pərˈsiːv/', example: 'How do you perceive the current economic situation?' },
        { word: 'restrict', meaning: '制限する', pronunciation: '/rɪˈstrɪkt/', example: 'Access to the area is restricted to staff.' },
        { word: 'suspend', meaning: '一時停止する、吊るす', pronunciation: '/səˈspend/', example: 'The project was suspended due to lack of funds.' },
        { word: 'coherence', meaning: '一貫性', pronunciation: '/koʊˈhɪrəns/', example: 'The essay lacks coherence and clarity.' },
        { word: 'exposure', meaning: '露出、被曝', pronunciation: '/ɪkˈspoʊʒər/', example: 'Avoid prolonged exposure to the sun.' },
        { word: 'framework', meaning: '枠組み', pronunciation: '/ˈfreɪmwɜːrk/', example: 'We need a legal framework for this action.' },
        { word: 'index', meaning: '指標、索引', pronunciation: '/ˈɪndeks/', example: 'The stock market index rose sharply.' },
        { word: 'integral', meaning: '不可欠な', pronunciation: '/ˈɪntɪɡrəl/', example: 'Communication is an integral part of the job.' },
        { word: 'neutral', meaning: '中立の', pronunciation: '/ˈnuːtrəl/', example: 'He decided to remain neutral in the argument.' },
        { word: 'depict', meaning: '描く、描写する', pronunciation: '/dɪˈpɪkt/', example: 'The painting depicts a scene from ancient mythology.' },
        { word: 'exploit', meaning: '活用する、搾取する', pronunciation: '/ɪkˈsplɔɪt/', example: 'We should exploit new technologies to improve efficiency.' },
        { word: 'inhibit', meaning: '抑制する、妨げる', pronunciation: '/ɪnˈhɪbɪt/', example: 'Fear of failure can inhibit creativity.' },
        { word: 'justify', meaning: '正当化する', pronunciation: '/ˈdʒʌstɪfaɪ/', example: 'How can you justify such a massive expense?' },
        { word: 'manipulate', meaning: '操作する、巧みに扱う', pronunciation: '/məˈnɪpjuleɪt/', example: 'The market was manipulated by large investors.' },
        { word: 'overlap', meaning: '重複する', pronunciation: '/ˌoʊvərˈlæp/', example: 'The two schedules have a slight overlap.' },
        { word: 'presume', meaning: '推定する、〜と思う', pronunciation: '/prɪˈzuːm/', example: 'I presume you have already eaten dinner.' },
        { word: 'reinforce', meaning: '強化する', pronunciation: '/ˌriːɪnˈfɔːrs/', example: 'The good results will reinforce the manager\'s belief.' },
        { word: 'simulate', meaning: '模擬する', pronunciation: '/ˈsɪmjuleɪt/', example: 'The flight simulator simulates real flying conditions.' },
        { word: 'terminate', meaning: '終わらせる', pronunciation: '/ˈtɜːrmɪneɪt/', example: 'The contract will terminate at the end of the year.' },
        { word: 'trigger', meaning: '引き起こす、誘因', pronunciation: '/ˈtrɪɡər/', example: 'The alarm was triggered by smoke.' },
        { word: 'consensus', meaning: '合意', pronunciation: '/kənˈsensəs/', example: 'There is a growing consensus on this environmental issue.' },
        { word: 'criteria', meaning: '基準 (criterionの複数形)', pronunciation: '/kraɪˈtɪriə/', example: 'The selection criteria are very strict.' },
        { word: 'currency', meaning: '通貨', pronunciation: '/ˈkɜːrənsi/', example: 'The US dollar is a widely used currency.' },
        { word: 'discipline', meaning: '規律、分野', pronunciation: '/ˈdɪsəplɪn/', example: 'She showed great discipline in her training.' },
        { word: 'entity', meaning: '実体、存在', pronunciation: '/ˈentəti/', example: 'The company operates as a separate legal entity.' },
        { word: 'hypothesis', meaning: '仮説', pronunciation: '/haɪˈpɑːθəsɪs/', example: 'The experiment failed to prove the hypothesis.' },
        { word: 'ideology', meaning: 'イデオロギー、思想', pronunciation: '/ˌaɪdiˈɑːlədʒi/', example: 'The two countries have different political ideologies.' },
        { word: 'implication', meaning: '影響、含意', pronunciation: '/ˌɪmplɪˈkeɪʃn/', example: 'What are the ethical implications of this discovery?' },
        { word: 'precedent', meaning: '前例', pronunciation: '/ˈpresɪdənt/', example: 'This decision sets a new legal precedent.' },
        { word: 'sequence', meaning: '順序、連続', pronunciation: '/ˈsiːkwəns/', example: 'The code must be executed in a specific sequence.' },
        { word: 'subsidy', meaning: '補助金', pronunciation: '/ˈsʌbsɪdi/', example: 'The government offers a subsidy for renewable energy.' },
        { word: 'transparency', meaning: '透明性', pronunciation: '/trænsˈpærənsi/', example: 'The new policy promotes greater transparency.' },
        { word: 'validity', meaning: '妥当性、有効性', pronunciation: '/vəˈlɪdəti/', example: 'We must check the validity of the passport.' },
        { word: 'verbal', meaning: '言葉の', pronunciation: '/ˈvɜːrbl/', example: 'He gave a verbal agreement, not a written one.' },
        { word: 'adverse', meaning: '不利な、逆の', pronunciation: '/ˈædvɜːrs/', example: 'The adverse weather conditions delayed the flight.' },
        { word: 'chronic', meaning: '慢性の', pronunciation: '/ˈkrɑːnɪk/', example: 'She suffers from chronic back pain.' },
        { word: 'counter', meaning: '反対の、対抗する', pronunciation: '/ˈkaʊntər/', example: 'His actions were a counter measure to the attack.' },
        { word: 'decimal', meaning: '十進法の、小数点', pronunciation: '/ˈdesɪml/', example: 'The answer should be expressed in a decimal format.' },
        { word: 'finite', meaning: '有限の', pronunciation: '/ˈfaɪnaɪt/', example: 'Our natural resources are finite.' },
        { word: 'inherent', meaning: '本来備わっている', pronunciation: '/ɪnˈhɪrənt/', example: 'There are inherent risks in this type of business.' },
        { word: 'innovative', meaning: '革新的な', pronunciation: '/ˈɪnəveɪtɪv/', example: 'The company developed an innovative solution.' },
        { word: 'marginal', meaning: 'わずかな、周辺の', pronunciation: '/ˈmɑːrdʒɪnl/', example: 'There was only a marginal difference in the results.' },
        { word: 'qualitative', meaning: '質的な', pronunciation: '/ˈkwɑːlɪteɪtɪv/', example: 'The study focuses on qualitative data, not numbers.' },
        { word: 'rigid', meaning: '厳格な、硬直した', pronunciation: '/ˈrɪdʒɪd/', example: 'The company has very rigid rules about dress code.' },
        { word: 'sole', meaning: '唯一の', pronunciation: '/soʊl/', example: 'His sole purpose in life is to help others.' },
        { word: 'statistical', meaning: '統計的な', pronunciation: '/stəˈtɪstɪkl/', example: 'We need to perform a statistical analysis of the findings.' },
        { word: 'subordinate', meaning: '下位の、部下', pronunciation: '/səˈbɔːrdɪnət/', example: 'The team leader is subordinate to the project manager.' },
        { word: 'sustainable', meaning: '持続可能な', pronunciation: '/səˈsteɪnəbl/', example: 'We are seeking sustainable energy sources.' },
        { word: 'commence', meaning: '始まる', pronunciation: '/kəˈmens/', example: 'The meeting will commence at 9 a.m.' },
        { word: 'confine', meaning: '限定する、閉じ込める', pronunciation: '/kənˈfaɪn/', example: 'Please confine your comments to the main topic.' },
        { word: 'contradict', meaning: '矛盾する、否定する', pronunciation: '/ˌkɑːntrəˈdɪkt/', example: 'The evidence contradicts his earlier testimony.' },
        { word: 'displace', meaning: '取って代わる、移動させる', pronunciation: '/dɪsˈpleɪs/', example: 'Automation will displace many manual jobs.' },
        { word: 'evolve', meaning: '進化する', pronunciation: '/ɪˈvɑːlv/', example: 'The company\'s strategy needs to evolve with the market.' },
        { word: 'fluctuate', meaning: '変動する', pronunciation: '/ˈflʌktʃueɪt/', example: 'The price of oil fluctuates constantly.' },
        { word: 'intervene', meaning: '介入する', pronunciation: '/ˌɪntərˈviːn/', example: 'The government had to intervene to stop the crisis.' },
        { word: 'mandate', meaning: '権限、義務付ける', pronunciation: '/ˈmændeɪt/', example: 'The people gave the president a clear mandate for change.' },
        { word: 'project', meaning: '予測する、計画する', pronunciation: '/prəˈdʒekt/', example: 'They project a 10% increase in sales next quarter.' },
        { word: 'replicate', meaning: '複製する、再現する', pronunciation: '/ˈreplɪkeɪt/', example: 'The experiment is difficult to replicate in different labs.' }
    ],
    '中級': [
        { word: 'alleviate', meaning: '軽減する', pronunciation: '/əˈliːvieɪt/', example: 'The medicine helped to alleviate the pain.' },
        { word: 'scrutinize', meaning: '綿密に調べる', pronunciation: '/ˈskruːtənaɪz/', example: 'The accountant will scrutinize the records.' },
        { word: 'paradox', meaning: '逆説、矛盾', pronunciation: '/ˈpærədɑːks/', example: 'It is a strange paradox that the best solution is often the simplest.' },
        { word: 'volatile', meaning: '不安定な、変わりやすい', pronunciation: '/ˈvɑːlətl/', example: 'The stock market has been extremely volatile recently.' },
        { word: 'arbitrary', meaning: '任意の、独断的な', pronunciation: '/ˈɑːrbɪtreri/', example: 'The choice of color was purely arbitrary.' },
        { word: 'exacerbate', meaning: '悪化させる', pronunciation: '/ɪɡˈzæsərbeɪt/', example: 'The noise will only exacerbate the headache.' },
        { word: 'transient', meaning: '一時的な', pronunciation: '/ˈtrænziənt/', example: 'The fog was merely a transient phenomenon.' },
        { word: 'adhere', meaning: '固守する、くっつく', pronunciation: '/ədˈhɪər/', example: 'All staff must strictly adhere to the company policy.' },
        { word: 'conceive', meaning: '思いつく、想像する', pronunciation: '/kənˈsiːv/', example: 'She conceived a brilliant plan for the marketing campaign.' },
        { word: 'concurrent', meaning: '同時に起こる', pronunciation: '/kənˈkɜːrənt/', example: 'The speaker will address two concurrent issues.' },
        { word: 'differentiate', meaning: '区別する', pronunciation: '/ˌdɪfəˈrenʃieɪt/', example: 'It is difficult to differentiate the two brands.' },
        { word: 'disseminate', meaning: '広める、普及させる', pronunciation: '/dɪˈsemɪneɪt/', example: 'The organization works to disseminate information about the virus.' },
        { word: 'embody', meaning: '具体化する、体現する', pronunciation: '/ɪmˈbɑːdi/', example: 'The statue embodies the spirit of peace.' },
        { word: 'entail', meaning: '伴う、必要とする', pronunciation: '/ɪnˈteɪl/', example: 'The job will entail a lot of traveling abroad.' },
        { word: 'foresee', meaning: '予見する', pronunciation: '/fɔːrˈsiː/', example: 'The experts foresaw the economic decline.' },
        { word: 'incur', meaning: '被る、負う', pronunciation: '/ɪnˈkɜːr/', example: 'The company incurred heavy losses last quarter.' },
        { word: 'oblige', meaning: '義務付ける、余儀なくさせる', pronunciation: '/əˈblaɪdʒ/', example: 'The law obliges parents to send their children to school.' },
        { word: 'pertain', meaning: '関連する', pronunciation: '/pərˈteɪn/', example: 'The rules pertaining to safety are very strict.' },
        { word: 'precede', meaning: '先行する', pronunciation: '/prɪˈsiːd/', example: 'A brief introduction will precede the main lecture.' },
        { word: 'reconcile', meaning: '調和させる、和解させる', pronunciation: '/ˈrekənsaɪl/', example: 'It is hard to reconcile the theory with the facts.' },
        { word: 'speculate', meaning: '推測する、投機する', pronunciation: '/ˈspekjuleɪt/', example: 'Analysts speculate about the future of the stock market.' },
        { word: 'synthesize', meaning: '統合する、合成する', pronunciation: '/ˈsɪnθəsaɪz/', example: 'The report synthesizes data from many different sources.' },
        { word: 'underscore', meaning: '強調する', pronunciation: '/ˌʌndərˈskɔːr/', example: 'The recent events underscore the need for change.' },
        { word: 'abstain', meaning: '控える', pronunciation: '/əbˈsteɪn/', example: 'She decided to abstain from voting in the election.' },
        { word: 'comprise', meaning: '〜から成る', pronunciation: '/kəmˈpraɪz/', example: 'The team comprises five members.' },
        { word: 'curtail', meaning: '切り詰める、削減する', pronunciation: '/kɜːrˈteɪl/', example: 'We need to curtail our spending to save money.' },
        { word: 'elicit', meaning: '引き出す', pronunciation: '/ɪˈlɪsɪt/', example: 'The interview failed to elicit any useful information.' },
        { word: 'foster', meaning: '育成する、促進する', pronunciation: '/ˈfɔːstər/', example: 'The university fosters a spirit of innovation.' },
        { word: 'mandate', meaning: '義務付ける、権限', pronunciation: '/ˈmændeɪt/', example: 'The new policy mandates all employees to attend the training.' },
        { word: 'mitigate', meaning: '和らげる、軽減する', pronunciation: '/ˈmɪtɪɡeɪt/', example: 'We must mitigate the negative effects of pollution.' },
        { word: 'polarize', meaning: '二極化する', pronunciation: '/ˈpoʊləraɪz/', example: 'The controversial topic polarized the community.' },
        { word: 'replicate', meaning: '複製する、再現する', pronunciation: '/ˈreplɪkeɪt/', example: 'The scientist successfully replicated the original experiment.' },
        { word: 'stipulate', meaning: '規定する、明記する', pronunciation: '/ˈstɪpjuleɪt/', example: 'The contract stipulates the conditions of employment.' },
        { word: 'substantiate', meaning: '実証する、具体化する', pronunciation: '/səbˈstænʃieɪt/', example: 'You must substantiate your claims with evidence.' },
        { word: 'transcend', meaning: '超える', pronunciation: '/trænˈsend/', example: 'Art that transcends cultural boundaries is powerful.' },
        { word: 'unify', meaning: '統一する', pronunciation: '/ˈjuːnɪfaɪ/', example: 'The new leader seeks to unify the divided party.' },
        { word: 'augment', meaning: '増加させる、増強する', pronunciation: '/ɔːɡˈment/', example: 'He augmented his income by working a second job.' },
        { word: 'confer', meaning: '授与する、相談する', pronunciation: '/kənˈfɜːr/', example: 'The university will confer degrees next month.' },
        { word: 'deviate', meaning: '逸脱する', pronunciation: '/ˈdiːvieɪt/', example: 'The airplane had to deviate from its planned route.' },
        { word: 'encompass', meaning: '包含する', pronunciation: '/ɪnˈkʌmpəs/', example: 'The study encompasses a wide range of topics.' },
        { word: 'eradicate', meaning: '根絶する', pronunciation: '/ɪˈrædɪkeɪt/', example: 'The goal is to eradicate the disease worldwide.' },
        { word: 'exert', meaning: '行使する、努力する', pronunciation: '/ɪɡˈzɜːrt/', example: 'He had to exert considerable effort to move the rock.' },
        { word: 'facilitate', meaning: '促進する、容易にする', pronunciation: '/fəˈsɪlɪteɪt/', example: 'The new software will facilitate data sharing.' },
        { word: 'perpetuate', meaning: '永続させる', pronunciation: '/pərˈpetʃueɪt/', example: 'The monument was built to perpetuate the memory of the soldiers.' },
        { word: 'premise', meaning: '前提', pronunciation: '/ˈpremɪs/', example: 'The whole argument is based on a false premise.' },
        { word: 'revert', meaning: '戻る', pronunciation: '/rɪˈvɜːrt/', example: 'The conversation quickly reverted to the original topic.' },
        { word: 'scrutiny', meaning: '綿密な調査', pronunciation: '/ˈskruːtəni/', example: 'The project is under intense public scrutiny.' },
        { word: 'specimen', meaning: '標本', pronunciation: '/ˈspésɪmən/', example: 'The scientist collected a soil specimen from the field.' },
        { word: 'subtle', meaning: '微妙な、巧妙な', pronunciation: '/ˈsʌtl/', example: 'There is a subtle difference between the two colors.' },
        { word: 'advent', meaning: '出現、到来', pronunciation: '/ˈædvent/', example: 'The advent of the internet changed everything.' },
        { word: 'cohesion', meaning: '結束、凝集力', pronunciation: '/koʊˈhiːʒn/', example: 'Team cohesion is vital for success.' },
        { word: 'dilemma', meaning: 'ジレンマ、板挟み', pronunciation: '/dɪˈlemə/', example: 'She faced a moral dilemma.' },
        { word: 'exponent', meaning: '指数、提唱者', pronunciation: '/ɪkˈspoʊnənt/', example: 'He is a leading exponent of modern art.' },
        { word: 'hierarchy', meaning: '階層、ヒエラルキー', pronunciation: '/ˈhaɪərɑːrki/', example: 'The company has a clear management hierarchy.' },
        { word: 'integrity', meaning: '誠実さ、完全性', pronunciation: '/ɪnˈteɡrəti/', example: 'He is known for his honesty and integrity.' },
        { word: 'liability', meaning: '責任、負債', pronunciation: '/ˌlaɪəˈbɪləti/', example: 'The company has a huge financial liability.' },
        { word: 'prejudice', meaning: '偏見', pronunciation: '/ˈpredʒədɪs/', example: 'We must fight against racial prejudice.' },
        { word: 'realm', meaning: '領域、範囲', pronunciation: '/relm/', example: 'The issue falls outside the realm of politics.' },
        { word: 'sanity', meaning: '正気、分別', pronunciation: '/ˈsænəti/', example: 'He questioned her sanity after the bizarre event.' },
        { word: 'trajectory', meaning: '軌道、進路', pronunciation: '/trəˈdʒektəri/', example: 'The rocket followed a perfect trajectory.' },
        { word: 'ad hoc', meaning: '特定の目的のための、場当たり的な', pronunciation: '/ˌæd ˈhɑːk/', example: 'An ad hoc committee was formed to address the crisis.' },
        { word: 'covert', meaning: '秘密の、隠された', pronunciation: '/ˈkoʊvɜːrt/', example: 'They conducted a covert operation in enemy territory.' },
        { word: 'deteriorate', meaning: '悪化する', pronunciation: '/dɪˈtɪriəreɪt/', example: 'The environmental conditions continue to deteriorate.' },
        { word: 'disparate', meaning: '異質な、かけ離れた', pronunciation: '/ˈdɪspərət/', example: 'The team combined disparate ideas into one solution.' },
        { word: 'equivocal', meaning: '曖昧な、どちらとも取れる', pronunciation: '/ɪˈkwɪvəkl/', example: 'His response was equivocal, avoiding a clear answer.' },
        { word: 'explicit', meaning: '明白な、露骨な', pronunciation: '/ɪkˈsplɪsɪt/', example: 'He gave explicit instructions to follow the rules.' },
        { word: 'extrinsic', meaning: '外的な', pronunciation: '/ekˈstrɪnsɪk/', example: 'Extrinsic factors influenced the outcome of the experiment.' },
        { word: 'generic', meaning: '一般的な、商標登録されていない', pronunciation: '/dʒəˈnerɪk/', example: 'The store sells generic brands of medicine.' },
        { word: 'homogeneous', meaning: '均質の', pronunciation: '/ˌhoʊməˈdʒiːniəs/', example: 'The community is culturally homogeneous.' },
        { word: 'impair', meaning: '損なう', pronunciation: '/ɪmˈper/', example: 'Smoking can seriously impair your health.' },
        { word: 'latent', meaning: '潜在的な', pronunciation: '/ˈleɪtnt/', example: 'The problem was latent for many years before it surfaced.' },
        { word: 'notwithstanding', meaning: '〜にもかかわらず', pronunciation: '/ˌnɑːtwɪθˈstændɪŋ/', example: 'Notwithstanding his efforts, he failed the exam.' },
        { word: 'perilous', meaning: '危険な', pronunciation: '/ˈperələs/', example: 'The mountain climb was a perilous journey.' },
        { word: 'prevalent', meaning: '普及している', pronunciation: '/ˈprevələnt/', example: 'The disease is more prevalent in tropical areas.' },
        { word: 'proficient', meaning: '熟練した', pronunciation: '/prəˈfɪʃnt/', example: 'She is proficient in three languages.' },
        { word: 'reciprocal', meaning: '相互の', pronunciation: '/rɪˈsɪprəkl/', example: 'They enjoyed a reciprocal relationship of trust.' },
        { word: 'stringent', meaning: '厳格な', pronunciation: '/ˈstrɪndʒənt/', example: 'The regulations are extremely stringent in this industry.' },
        { word: 'tentative', meaning: '仮の、ためらいがちな', pronunciation: '/ˈtentətɪv/', example: 'We have made a tentative arrangement for the meeting.' },
        { word: 'underscore', meaning: '強調する', pronunciation: '/ˌʌndərˈskɔːr/', example: 'The report underscores the seriousness of the situation.' },
        { word: 'virtually', meaning: '実質的には、ほとんど', pronunciation: '/ˈvɜːrtʃuəli/', example: 'The work is virtually complete.' },
        { word: 'advocate', meaning: '提唱する、支持者', pronunciation: '/ˈædvəkeɪt/', example: 'She advocates for better public transportation.' },
        { word: 'confine', meaning: '限定する、閉じ込める', pronunciation: '/kənˈfaɪn/', example: 'The discussion was confined to the topic of budget.' },
        { word: 'convene', meaning: '招集する', pronunciation: '/kənˈviːn/', example: 'The committee will convene next Tuesday.' },
        { word: 'deem', meaning: '見なす', pronunciation: '/diːm/', example: 'The action was deemed necessary for safety.' },
        { word: 'discredit', meaning: '信用を失わせる', pronunciation: '/dɪsˈkredɪt/', example: 'The scandal discredited the politician.' },
        { word: 'encroach', meaning: '侵害する、侵食する', pronunciation: '/ɪnˈkroʊtʃ/', example: 'The sea is gradually encroaching on the coastline.' },
        { word: 'evoke', meaning: '呼び起こす', pronunciation: '/ɪˈvoʊk/', example: 'The song evokes memories of his childhood.' },
        { word: 'feasible', meaning: '実行可能な', pronunciation: '/ˈfiːzəbl/', example: 'The project is feasible within the given time limit.' },
        { word: 'incite', meaning: '扇動する', pronunciation: '/ɪnˈsaɪt/', example: 'The leader was accused of inciting violence.' },
        { word: 'invoke', meaning: '発動する、引き合いに出す', pronunciation: '/ɪnˈvoʊk/', example: 'He decided to invoke the emergency clause.' },
        { word: 'lieutenant', meaning: '中尉、代理', pronunciation: '/luːˈtenənt/', example: 'He was promoted to lieutenant last month.' },
        { word: 'obsolete', meaning: '廃れた', pronunciation: '/ˌɑːbsəˈliːt/', example: 'The old computer system is now obsolete.' },
        { word: 'proliferate', meaning: '急増する', pronunciation: '/prəˈlɪfəreɪt/', example: 'Cell phones have proliferated in recent years.' },
        { word: 'recourse', meaning: '頼ること、頼みとするもの', pronunciation: '/ˈriːkɔːrs/', example: 'His only recourse was to appeal to the court.' },
        { word: 'reprimand', meaning: '叱責する', pronunciation: '/ˈreprɪmænd/', example: 'She was given a severe reprimand for her mistakes.' },
        { word: 'sanction', meaning: '制裁、承認', pronunciation: '/ˈsæŋkʃn/', example: 'The UN imposed economic sanctions on the country.' },
        { word: 'solicit', meaning: '懇願する、求める', pronunciation: '/səˈlɪsɪt/', example: 'The charity is soliciting donations from the public.' },
        { word: 'unprecedented', meaning: '前例のない', pronunciation: '/ʌnˈpresɪdentɪd/', example: 'The crisis reached an unprecedented level.' },
        { word: 'vicinity', meaning: '近隣、付近', pronunciation: '/vəˈsɪnəti/', example: 'There are no good restaurants in the immediate vicinity.' },
        { word: 'vocation', meaning: '天職、職業', pronunciation: '/voʊˈkeɪʃn/', example: 'He felt that teaching was his true vocation.' },
        { word: 'warrant', meaning: '正当な理由となる、令状', pronunciation: '/ˈwɔːrənt/', example: 'The situation does not warrant such drastic measures.' },
        { word: 'allegiance', meaning: '忠誠心', pronunciation: '/əˈliːdʒəns/', example: 'Citizens must swear allegiance to the state.' },
        { word: 'culminate', meaning: '最高潮に達する、終わる', pronunciation: '/ˈkʌlmɪneɪt/', example: 'The tension culminated in a massive protest.' },
        { word: 'disdain', meaning: '軽蔑', pronunciation: '/dɪsˈdeɪn/', example: 'He viewed the proposal with utter disdain.' },
        { word: 'ephemeral', meaning: 'つかの間の', pronunciation: '/ɪˈfemərəl/', example: 'Fame is often ephemeral.' },
        { word: 'expedite', meaning: '促進する', pronunciation: '/ˈekspədaɪt/', example: 'We need to expedite the process to meet the deadline.' },
        { word: 'finesse', meaning: '手腕、巧妙さ', pronunciation: '/fɪˈnes/', example: 'The politician handled the issue with great finesse.' },
        { word: 'impunity', meaning: '罰を免れること', pronunciation: '/ɪmˈpjuːnəti/', example: 'The criminal acted with impunity.' },
        { word: 'innate', meaning: '生まれつきの', pronunciation: '/ɪˈneɪt/', example: 'She has an innate talent for music.' },
        { word: 'juxtapose', meaning: '並置する', pronunciation: '/ˌdʒʌkstəˈpoʊz/', example: 'The artist likes to juxtapose bright and dark colors.' },
        { word: 'languish', meaning: '衰える', pronunciation: '/ˈlæŋɡwɪʃ/', example: 'The project is languishing due to lack of funding.' },
        { word: 'ludicrous', meaning: 'ばかげた', pronunciation: '/ˈluːdɪkrəs/', example: 'The idea was so ludicrous that everyone laughed.' },
        { word: 'paradigm', meaning: '模範、理論的枠組み', pronunciation: '/ˈpærədaɪm/', example: 'The new discovery shifted the entire scientific paradigm.' },
        { word: 'plethora', meaning: '過多', pronunciation: '/ˈpleθərə/', example: 'There is a plethora of choices in the supermarket.' },
        { word: 'ubiquitous', meaning: 'どこにでもある', pronunciation: '/juːˈbɪkwɪtəs/', example: 'Smartphones have become ubiquitous in modern society.' }
    ],
    '上級': [
        { word: 'perplex', meaning: '困惑させる', pronunciation: '/pərˈpleks/', example: 'The sudden change in policy perplexed everyone.' },
        { word: 'ubiquitous', meaning: 'どこにでもある', pronunciation: '/juːˈbɪkwɪtəs/', example: 'In the modern age, digital devices have become ubiquitous.' },
        { word: 'meticulous', meaning: '細心の注意を払った', pronunciation: '/məˈtɪkjələs/', example: 'The scientist was meticulous in recording the data.' },
        { word: 'tacit', meaning: '暗黙の', pronunciation: '/ˈtæsɪt/', example: 'There was a tacit agreement to not discuss the incident.' },
        { word: 'recalcitrant', meaning: '強情な、反抗的な', pronunciation: '/rɪˈkælsɪtrənt/', example: 'The recalcitrant student refused to follow the rules.' },
        { word: 'acumen', meaning: '洞察力、鋭さ', pronunciation: '/ˈækjʊmən/', example: 'Her business acumen helped the company succeed.' },
        { word: 'belligerent', meaning: '好戦的な', pronunciation: '/bəˈlɪdʒərənt/', example: 'The politician took a belligerent stance on foreign policy.' },
        { word: 'capricious', meaning: '気まぐれな', pronunciation: '/kəˈprɪʃəs/', example: 'The weather in the mountains is notoriously capricious.' },
        { word: 'deleterious', meaning: '有害な', pronunciation: '/ˌdelɪˈtɪriəs/', example: 'Lack of sleep has a deleterious effect on health.' },
        { word: 'ephemeral', meaning: 'つかの間の', pronunciation: '/ɪˈfemərəl/', example: 'Fame in the entertainment industry is often ephemeral.' },
        { word: 'fastidious', meaning: '細心の注意を払う、気難しい', pronunciation: '/fəˈstɪdiəs/', example: 'She is fastidious about her appearance and work quality.' },
        { word: 'gregarious', meaning: '社交的な', pronunciation: '/ɡrɪˈɡɛriəs/', example: 'He is a gregarious person who enjoys parties.' },
        { word: 'haughty', meaning: '傲慢な', pronunciation: '/ˈhɔːti/', example: 'His haughty attitude alienated his colleagues.' },
        { word: 'impecunious', meaning: '貧乏な', pronunciation: '/ˌɪmpɪˈkjuːniəs/', example: 'He started his career as an impecunious artist.' },
        { word: 'jettison', meaning: '投棄する、捨てる', pronunciation: '/ˈdʒetɪsn/', example: 'We must jettison old ideas that no longer work.' },
        { word: 'kudos', meaning: '名声、称賛', pronunciation: '/ˈkuːdoʊs/', example: 'She received kudos for her outstanding research.' },
        { word: 'languid', meaning: 'けだるい、活気のない', pronunciation: '/ˈlæŋɡwɪd/', example: 'The languid summer afternoon invited a nap.' },
        { word: 'magnanimous', meaning: '寛大な', pronunciation: '/mæɡˈnænɪməs/', example: 'The winner was magnanimous in victory.' },
        { word: 'nebulous', meaning: '曖昧な、不明瞭な', pronunciation: '/ˈnebjələs/', example: 'The reform plan remains nebulous and lacks detail.' },
        { word: 'obsequious', meaning: 'へつらう', pronunciation: '/əbˈsiːkwiəs/', example: 'The waiter was obsequious to the rich customer.' },
        { word: 'paucity', meaning: '不足', pronunciation: '/ˈpɔːsəti/', example: 'There is a paucity of reliable data on this subject.' },
        { word: 'querulous', meaning: '不満の多い、愚痴っぽい', pronunciation: '/ˈkwɛrələs/', example: 'The customer was querulous about the slow service.' },
        { word: 'ruminate', meaning: '反芻する、熟考する', pronunciation: '/ˈruːmɪneɪt/', example: 'She ruminated on the strange turn of events.' },
        { word: 'sanctimonious', meaning: '独善的な、偽善的な', pronunciation: '/ˌsæŋktɪˈmoʊniəs/', example: 'His sanctimonious speech did not impress the audience.' },
        { word: 'turgid', meaning: '誇張された、難解な', pronunciation: '/ˈtɜːrdʒɪd/', example: 'The professor\'s lecture was turgid and difficult to follow.' },
        { word: 'unctuous', meaning: 'ねんごろな、お世辞たらたらの', pronunciation: '/ˈʌŋktʃuəs/', example: 'We were put off by the salesman\'s unctuous manner.' },
        { word: 'vacillate', meaning: '迷う、動揺する', pronunciation: '/ˈvæsɪleɪt/', example: 'The government continues to vacillate on the issue of tax reform.' },
        { word: 'wane', meaning: '衰える、欠ける', pronunciation: '/weɪn/', example: 'The moon is beginning to wane tonight.' },
        { word: 'xenophobia', meaning: '外国人嫌い', pronunciation: '/ˌzenəˈfoʊbiə/', example: 'The rise of nationalism often leads to xenophobia.' },
        { word: 'yoke', meaning: '支配、束縛', pronunciation: '/joʊk/', example: 'The nation was finally freed from the yoke of colonialism.' },
        { word: 'zealous', meaning: '熱心な', pronunciation: '/ˈzeləs/', example: 'He is a zealous supporter of environmental causes.' },
        { word: 'adulation', meaning: '過度の賞賛、追従', pronunciation: '/ˌædʒuˈleɪʃn/', example: 'The rock star received endless adulation from his fans.' },
        { word: 'bombastic', meaning: '大げさな、もったいぶった', pronunciation: '/bɑːmˈbæstɪk/', example: 'His speech was full of bombastic rhetoric.' },
        { word: 'cajole', meaning: '言いくるめる、甘言で説得する', pronunciation: '/kəˈdʒoʊl/', example: 'She tried to cajole him into buying a new car.' },
        { word: 'demagogue', meaning: '扇動政治家', pronunciation: '/ˈdeməɡɑːɡ/', example: 'The demagogue gained power by exploiting public fear.' },
        { word: 'enervate', meaning: '気力を奪う', pronunciation: '/ˈenərveɪt/', example: 'The heat began to enervate the marathon runners.' },
        { word: 'flummox', meaning: 'まごつかせる', pronunciation: '/ˈflʌməks/', example: 'The tricky question completely flummoxed the student.' },
        { word: 'impetuous', meaning: '衝動的な、性急な', pronunciation: '/ɪmˈpetʃuəs/', example: 'The impetuous decision led to immediate problems.' },
        { word: 'inchoate', meaning: '未発達の、初期の', pronunciation: '/ˈɪnkoʊət/', example: 'The project is still in an inchoate stage.' },
        { word: 'ineffable', meaning: '言葉では表現しがたい', pronunciation: '/ɪnˈefəbl/', example: 'She described the joy as ineffable.' },
        { word: 'juxtapose', meaning: '並置する', pronunciation: '/ˌdʒʌkstəˈpoʊz/', example: 'The exhibition juxtaposes ancient artifacts with modern art.' },
        { word: 'lugubrious', meaning: '陰気な、悲しげな', pronunciation: '/lʊˈɡuːbriəs/', example: 'The funeral was marked by a lugubrious silence.' },
        { word: 'maudlin', meaning: '感傷的すぎる', pronunciation: '/ˈmɔːdlɪn/', example: 'After a few drinks, he became maudlin and started crying.' },
        { word: 'nostrum', meaning: '秘策、いんちき薬', pronunciation: '/ˈnɑːstrəm/', example: 'The politician offered a simple nostrum for the economic crisis.' },
        { word: 'palpable', meaning: '明白な、触れることができる', pronunciation: '/ˈpælpəbl/', example: 'There was a palpable sense of tension in the room.' },
        { word: 'quixotic', meaning: '理想主義的で非現実的な', pronunciation: '/kwɪkˈsɑːtɪk/', example: 'His quixotic quest for perfect justice was admirable but impractical.' },
        { word: 'replete', meaning: '満ちている', pronunciation: '/rɪˈpliːt/', example: 'The library is replete with books on history.' },
        { word: 'serendipity', meaning: '思わぬ発見の能力、偶然の幸運', pronunciation: '/ˌserənˈdɪpəti/', example: 'Meeting my old friend there was pure serendipity.' },
        { word: 'truculent', meaning: '反抗的な、けんか腰の', pronunciation: '/ˈtrʌkjələnt/', example: 'The truculent student was sent out of the class.' },
        { word: 'vituperate', meaning: '罵倒する', pronunciation: '/vɪˈtuːpəreɪt/', example: 'He vituperated his opponent in front of the press.' },
        { word: 'winsome', meaning: '魅力的な、人を引き付ける', pronunciation: '/ˈwɪnsəm/', example: 'She won the audience over with her winsome smile.' },
        { word: 'abrogate', meaning: '廃止する', pronunciation: '/ˈæbrəɡeɪt/', example: 'The parliament voted to abrogate the old treaty.' },
        { word: 'confluence', meaning: '合流、集合', pronunciation: '/ˈkɑːnfluəns/', example: 'The city is located at the confluence of two major rivers.' },
        { word: 'denizen', meaning: '住人', pronunciation: '/ˈdenɪzn/', example: 'The coyote is a denizen of the desert.' },
        { word: 'exigent', meaning: '緊急を要する', pronunciation: '/ˈekzɪdʒənt/', example: 'The exigent needs of the poor demanded immediate attention.' }
    ]
};

// DOM要素の取得（省略）...

const wordDisplay = document.getElementById('wordDisplay');
const pronunciationDisplay = document.getElementById('pronunciationDisplay');
const meaningDisplay = document.getElementById('meaningDisplay');
const exampleDisplay = document.getElementById('exampleDisplay');
const levelDisplay = document.getElementById('levelDisplay');
const progressDisplay = document.getElementById('progressDisplay');
const detailsContainer = document.querySelector('.details');
const levelButtons = document.querySelectorAll('.level-btn');
const showAnswerBtn = document.getElementById('showAnswerBtn');
const nextWordBtn = document.getElementById('nextWordBtn');
const markCorrectBtn = document.getElementById('markCorrectBtn');
const markIncorrectBtn = document.getElementById('markIncorrectBtn');
const evaluationButtonsDiv = document.querySelector('.evaluation-buttons');
const playAudioBtn = document.getElementById('playAudioBtn');
const questionCountSelect = document.getElementById('questionCount');
const toggleReviewModeBtn = document.getElementById('toggleReviewModeBtn');
const addToReviewBtn = document.getElementById('addToReviewBtn');

// 復習リスト関連モーダル要素
const showReviewListBtn = document.getElementById('showReviewListBtn');
const reviewListModal = document.getElementById('reviewListModal');
const reviewCloseBtn = document.querySelector('.review-close-btn');
const reviewListContainer = document.getElementById('reviewListContainer');
const reviewSearchInput = document.getElementById('reviewSearchInput');

// 全単語リスト関連モーダル要素 (新規)
const showAllWordsListBtn = document.getElementById('showAllWordsListBtn');
const allWordsModal = document.getElementById('allWordsModal');
const allWordsCloseBtn = document.querySelector('.all-words-close-btn');
const allWordsLevelButtons = document.querySelectorAll('.all-words-level-btn');
const allWordsListContainer = document.getElementById('allWordsListContainer');
const allWordsSearchInput = document.getElementById('allWordsSearchInput');


// アプリケーションの状態管理（省略）...
let currentLevel = '初級';
let currentWordIndex = 0;
let currentWordList = [];
let currentIndexInSet = 0;
let allWordsForLevel = [];
let reviewList = loadReviewList();
let isReviewMode = false;
let currentAllWordsLevel = '初級';

// **Web Speech APIの初期化ロジックを修正**
const synth = window.speechSynthesis;
let preferredEnglishVoice = null; // 優先する英語の音声オブジェクト

function initializeSpeechSynthesis() {
    const voices = synth.getVoices();
    
    // 1. Google Chromeの標準音声を探す (Apple製品以外で高品質)
    preferredEnglishVoice = voices.find(voice => 
        voice.lang.includes('en-US') && (voice.name.includes('Google') || voice.name.includes('Chrome'))
    );
    
    // 2. Googleが見つからなければ、Appleの最も自然な声を探す (Apple製品での改善)
    if (!preferredEnglishVoice) {
         preferredEnglishVoice = voices.find(voice => 
            voice.lang.includes('en-US') && (voice.name.includes('Samantha') || voice.name.includes('Alex'))
        );
    }

    // 3. それも見つからなければ、一般的なen-US/en-GBの声、または最初の一つを使用
    if (!preferredEnglishVoice) {
        preferredEnglishVoice = voices.find(voice => voice.lang.includes('en-US')) || 
                                voices.find(voice => voice.lang.includes('en-GB')) || 
                                voices[0];
    }
}

// 音声リストは非同期で読み込まれるため、イベントリスナーを設定
if (synth.onvoiceschanged !== undefined) {
    synth.onvoiceschanged = initializeSpeechSynthesis;
}
// ページロード時にも一度試行
initializeSpeechSynthesis();


// --- データの準備と初期化 ---

function loadReviewList() {
    try {
        const storedList = localStorage.getItem('reviewWords');
        return storedList ? JSON.parse(storedList) : [];
    } catch (e) {
        console.error("Error loading review list:", e);
        return [];
    }
}

function saveReviewList() {
    try {
        const uniqueReviewWords = Array.from(new Set(reviewList.map(item => item.word)))
            .map(word => reviewList.find(item => item.word === word));
        reviewList = uniqueReviewWords;
        localStorage.setItem('reviewWords', JSON.stringify(reviewList));
        updateReviewButtonText();
    } catch (e) {
        console.error("Error saving review list:", e);
    }
}

function resetAndStart() {
    currentWordIndex = 0;
    currentIndexInSet = 0;
    
    if (isReviewMode) {
        if (reviewList.length === 0) {
            displayFinishMessage("復習リストは空です！", "復習する問題がありません。リストに単語を追加してください。", "復習モード");
            return;
        }
        allWordsForLevel = shuffleArray([...reviewList]);
        levelDisplay.textContent = "難易度: 復習モード";
    } else {
        allWordsForLevel = shuffleArray([...wordData[currentLevel]]);
        levelDisplay.textContent = `難易度: ${currentLevel}`;
    }

    prepareNextWordSet();
    displayWord();
    updateControls(false);
    if (!isReviewMode) {
        updateLevelButtons(currentLevel);
    }
}

function prepareNextWordSet() {
    const maxWords = allWordsForLevel.length;
    let count = questionCountSelect.value === 'all' ? maxWords : parseInt(questionCountSelect.value, 10);
    
    const endIndex = Math.min(currentWordIndex + count, maxWords);
    currentWordList = allWordsForLevel.slice(currentWordIndex, endIndex);
    
    if (currentWordList.length === 0) {
        displayFinishMessage(
            isReviewMode ? "復習リストの全問題が終了しました。" : "この難易度の全問題が終了しました。",
            "学習モードを切り替えるか、別の難易度を選択してください。",
            isReviewMode ? "復習モード" : currentLevel
        );
        return;
    }
    
    currentIndexInSet = 0;
    updateProgress();
}


// --- UIの更新と表示 ---

function updateProgress() {
    const totalInSet = currentWordList.length;
    const currentProgress = currentIndexInSet + 1;
    progressDisplay.textContent = `進捗: ${currentProgress}/${totalInSet}`;
}

function displayWord() {
    if (currentWordList.length === 0) {
        return; 
    }
    
    const wordObj = currentWordList[currentIndexInSet];
    
    wordDisplay.textContent = wordObj.word;
    pronunciationDisplay.textContent = wordObj.pronunciation;
    meaningDisplay.textContent = `意味: ${wordObj.meaning}`;
    exampleDisplay.textContent = wordObj.example;
    
    detailsContainer.classList.remove('visible');
    updateControls(false);
}

function updateControls(answerVisible) {
    evaluationButtonsDiv.classList.toggle('hidden', !answerVisible);
    showAnswerBtn.classList.toggle('hidden', answerVisible);
    nextWordBtn.classList.toggle('hidden', false);
    addToReviewBtn.classList.toggle('hidden', false);
}

function displayFinishMessage(title, message, level) {
    wordDisplay.textContent = title;
    pronunciationDisplay.textContent = "";
    meaningDisplay.textContent = "";
    exampleDisplay.textContent = message;
    progressDisplay.textContent = `進捗: ${allWordsForLevel.length}/${allWordsForLevel.length} (完了)`;
    levelDisplay.textContent = `難易度: ${level}`;
    
    detailsContainer.classList.remove('visible');
    evaluationButtonsDiv.classList.add('hidden');
    showAnswerBtn.classList.add('hidden');
    nextWordBtn.classList.add('hidden');
    addToReviewBtn.classList.add('hidden');
}

function updateLevelButtons(activeLevel) {
    levelButtons.forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-level') === activeLevel);
    });
}

function updateReviewButtonText() {
    const count = reviewList.length;
    let text = isReviewMode ? 
        `📚 復習モードをやめる` : 
        `📚 復習モード (${count}問)`;
    toggleReviewModeBtn.textContent = text;
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// --- 復習リストのモーダル操作 ---

showReviewListBtn.addEventListener('click', () => {
    renderReviewList(reviewList);
    reviewListModal.style.display = "block";
});

reviewCloseBtn.addEventListener('click', () => {
    reviewListModal.style.display = "none";
    reviewSearchInput.value = '';
});

// モーダル外クリックで閉じる (両方に対応)
window.addEventListener('click', (event) => {
    if (event.target == reviewListModal) {
        reviewListModal.style.display = "none";
        reviewSearchInput.value = '';
    }
    if (event.target == allWordsModal) {
        allWordsModal.style.display = "none";
        allWordsSearchInput.value = '';
    }
});

function renderReviewList(list) {
    reviewListContainer.innerHTML = '';
    
    if (list.length === 0) {
        reviewListContainer.innerHTML = '<p style="text-align: center; color: #777;">復習リストに単語は登録されていません。</p>';
        return;
    }
    
    list.forEach(wordObj => {
        const item = document.createElement('div');
        item.className = 'review-item';
        item.setAttribute('data-word', wordObj.word);

        const wordSpan = document.createElement('span');
        wordSpan.className = 'review-word';
        wordSpan.textContent = `${wordObj.word} (${wordObj.meaning})`;

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = '削除';
        
        deleteBtn.addEventListener('click', () => {
            removeWordFromReviewList(wordObj.word);
        });

        item.appendChild(wordSpan);
        item.appendChild(deleteBtn);
        reviewListContainer.appendChild(item);
    });
}

function removeWordFromReviewList(wordToRemove) {
    reviewList = reviewList.filter(item => item.word !== wordToRemove);
    saveReviewList();

    renderReviewList(reviewList);
    
    if (isReviewMode) {
        resetAndStart();
    }
}

reviewSearchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filteredList = reviewList.filter(wordObj => 
        wordObj.word.toLowerCase().includes(searchTerm) || 
        wordObj.meaning.includes(searchTerm)
    );
    renderReviewList(filteredList);
});


// --- 全単語リストのモーダル操作 (新規ロジック) ---

showAllWordsListBtn.addEventListener('click', () => {
    // 最初に選択されているレベル（デフォルトは'初級'）のリストを描画
    renderAllWordsList(wordData[currentAllWordsLevel]);
    updateAllWordsLevelButtons(currentAllWordsLevel);
    allWordsModal.style.display = "block";
});

allWordsCloseBtn.addEventListener('click', () => {
    allWordsModal.style.display = "none";
    allWordsSearchInput.value = ''; // 検索をリセット
});

// レベル切り替えボタンのリスナー
allWordsLevelButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const selectedLevel = e.target.getAttribute('data-level');
        currentAllWordsLevel = selectedLevel;
        updateAllWordsLevelButtons(selectedLevel);
        allWordsSearchInput.value = ''; // レベル変更時に検索をリセット
        renderAllWordsList(wordData[selectedLevel]);
    });
});

// 全単語リストの検索機能
allWordsSearchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const currentList = wordData[currentAllWordsLevel];
    
    const filteredList = currentList.filter(wordObj => 
        wordObj.word.toLowerCase().includes(searchTerm) || 
        wordObj.meaning.includes(searchTerm)
    );
    renderAllWordsList(filteredList);
});

// 全単語リストの描画関数
function renderAllWordsList(list) {
    allWordsListContainer.innerHTML = '';
    
    if (list.length === 0) {
        allWordsListContainer.innerHTML = '<p style="text-align: center; color: #777;">このレベルには単語が登録されていません。</p>';
        return;
    }
    
    list.forEach(wordObj => {
        const item = document.createElement('div');
        item.className = 'all-word-item';

        const wordText = document.createElement('strong');
        wordText.textContent = wordObj.word;

        const meaningText = document.createElement('span');
        meaningText.className = 'all-word-meaning';
        meaningText.textContent = ` : ${wordObj.meaning}`;

        item.appendChild(wordText);
        item.appendChild(meaningText);
        allWordsListContainer.appendChild(item);
    });
}

// 全単語リストのレベルボタンのアクティブ状態を更新
function updateAllWordsLevelButtons(activeLevel) {
    allWordsLevelButtons.forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-level') === activeLevel);
    });
}


// --- メインアプリのイベントリスナー ---

levelButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const selectedLevel = e.target.getAttribute('data-level');
        isReviewMode = false;
        toggleReviewModeBtn.classList.remove('review-active');
        if (currentLevel !== selectedLevel) {
            currentLevel = selectedLevel;
            resetAndStart();
        }
        updateReviewButtonText();
    });
});

questionCountSelect.addEventListener('change', () => {
    if (!isReviewMode) {
        resetAndStart();
    }
});

showAnswerBtn.addEventListener('click', () => {
    detailsContainer.classList.add('visible');
    updateControls(true);
});

markCorrectBtn.addEventListener('click', () => {
    if (isReviewMode) {
        const currentWord = currentWordList[currentIndexInSet];
        reviewList = reviewList.filter(item => item.word !== currentWord.word);
        saveReviewList();
    }
    moveToNextWord();
});

markIncorrectBtn.addEventListener('click', () => {
    const currentWord = currentWordList[currentIndexInSet];
    reviewList.push(currentWord);
    saveReviewList();
    moveToNextWord();
});

nextWordBtn.addEventListener('click', () => {
    moveToNextWord();
});

addToReviewBtn.addEventListener('click', () => {
    if (currentWordList.length === 0) return;
    const currentWord = currentWordList[currentIndexInSet];
    
    if (reviewList.some(item => item.word === currentWord.word)) {
        alert(`${currentWord.word} は既に復習リストに登録されています。`);
    } else {
        reviewList.push(currentWord);
        saveReviewList();
        alert(`${currentWord.word} を復習リストに追加しました。`);
    }
});

function moveToNextWord() {
    currentIndexInSet++;
    
    if (currentIndexInSet < currentWordList.length) {
        displayWord();
        updateProgress();
    } else {
        currentWordIndex += currentWordList.length;
        
        if (currentWordIndex < allWordsForLevel.length) {
            prepareNextWordSet();
            displayWord();
        } else {
            displayFinishMessage(
                isReviewMode ? "復習リストの全問題が終了しました。" : "この難易度の全問題が終了しました。",
                "学習モードを切り替えるか、別の難易度を選択してください。",
                isReviewMode ? "復習モード" : currentLevel
            );
        }
    }
}

// **音声再生ボタンの処理を修正**
playAudioBtn.addEventListener('click', () => {
    if (synth.speaking) {
        synth.cancel();
    }
    
    const wordToSpeak = wordDisplay.textContent;
    if (wordToSpeak && wordToSpeak !== "--- 単語 ---") {
        const utterance = new SpeechSynthesisUtterance(wordToSpeak);
        
        // 優先する音声があればそれを設定
        if (preferredEnglishVoice) {
            utterance.voice = preferredEnglishVoice;
            utterance.lang = preferredEnglishVoice.lang;
        } else {
            // 見つからなければデフォルトでen-US
            utterance.lang = 'en-US';
        }

        // **速度とピッチを調整し、不自然さを軽減**
        // 速度を少し上げる（速すぎる場合は0.8に戻すなど調整可能）
        utterance.rate = 1.0; 
        // ピッチを標準（1.0）より少し低く/高くして調整（ロボット感を減らす）
        utterance.pitch = 1.1; 

        synth.speak(utterance);
    }
});


// アプリの開始
initializeApp();

function initializeApp() {
    saveReviewList();
    updateReviewButtonText();
    resetAndStart();
    // 音声初期化が非同期の場合があるため、ここでも呼び出しを保持
    initializeSpeechSynthesis(); 
}