import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import { FileText, Shield, CreditCard, Gift, ChevronDown, ChevronUp, Search } from 'lucide-react';

const ALLOWED_CATEGORIES = ['Insurance', 'Subsidy', 'Loan'];

const getCategoryIcon = (category) => {
  switch (category) {
    case 'Insurance':
      return <Shield className="w-6 h-6" />;
    case 'Loan':
      return <CreditCard className="w-6 h-6" />;
    case 'Subsidy':
      return <Gift className="w-6 h-6" />;
    default:
      return <FileText className="w-6 h-6" />;
  }
};

const getCategoryColor = (category) => {
  switch (category) {
    case 'Insurance':
      return 'from-blue-600 to-blue-700 dark:from-blue-500 dark:to-blue-600';
    case 'Loan':
      return 'from-emerald-600 to-emerald-700 dark:from-emerald-500 dark:to-emerald-600';
    case 'Subsidy':
      return 'from-purple-600 to-purple-700 dark:from-purple-500 dark:to-purple-600';
    default:
      return 'from-slate-600 to-slate-700 dark:from-slate-500 dark:to-slate-600';
  }
};

const Policies = () => {
  const [policies, setPolicies] = useState([]);
  const [filteredPolicies, setFilteredPolicies] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedPolicy, setExpandedPolicy] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPolicies = async () => {
      try {
        const response = await fetch('/data/policies.json');
        const data = await response.json();
        
        // Filter to only allowed categories
        const filteredData = data.filter(policy => 
          ALLOWED_CATEGORIES.includes(policy.category)
        );
        
        setPolicies(filteredData);
        setFilteredPolicies(filteredData);
      } catch (error) {
        console.error('Error fetching policies:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPolicies();
  }, []);

  useEffect(() => {
    let result = policies;

    // Filter by category
    if (selectedCategory !== 'All') {
      result = result.filter(policy => policy.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      result = result.filter(policy =>
        policy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        policy.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredPolicies(result);
  }, [selectedCategory, searchTerm, policies]);

  const toggleExpand = (policyId) => {
    setExpandedPolicy(expandedPolicy === policyId ? null : policyId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <FileText className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400 bg-clip-text text-transparent">
              Government Schemes
            </h1>
          </div>
          <p className="text-slate-600 dark:text-slate-300 text-lg">
            Explore essential schemes for farmers
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="max-w-2xl mx-auto mb-6"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search schemes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-xl shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500 placeholder-slate-400 dark:placeholder-slate-500"
            />
          </div>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-3 justify-center mb-8"
        >
          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-6 py-2 rounded-full font-medium transition-all ${
              selectedCategory === 'All'
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            All Schemes
          </button>
          {ALLOWED_CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`flex items-center gap-2 px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              {getCategoryIcon(category)}
              <span>{category}</span>
            </button>
          ))}
        </motion.div>

        {/* Policies Grid */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
          </div>
        ) : filteredPolicies.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-slate-500 dark:text-slate-400 text-lg">
              No schemes found matching your criteria.
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredPolicies.map((policy, index) => (
              <motion.div
                key={policy.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                {/* Card Header */}
                <div className={`bg-gradient-to-r ${getCategoryColor(policy.category)} p-6 text-white`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {getCategoryIcon(policy.category)}
                        <span className="text-sm font-medium opacity-90">{policy.category}</span>
                      </div>
                      <h3 className="text-xl font-bold">{policy.name}</h3>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <p className="text-slate-600 dark:text-slate-300 mb-4">
                    {policy.description}
                  </p>

                  <button
                    onClick={() => toggleExpand(policy.id)}
                    className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-medium hover:underline mb-4"
                  >
                    {expandedPolicy === policy.id ? (
                      <>
                        <ChevronUp className="w-5 h-5" />
                        <span>Show Less</span>
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-5 h-5" />
                        <span>Show More Details</span>
                      </>
                    )}
                  </button>

                  {expandedPolicy === policy.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-4"
                    >
                      {/* Benefits */}
                      <div>
                        <h4 className="font-semibold text-slate-700 dark:text-slate-300 mb-2">Benefits:</h4>
                        <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-400">
                          {policy.benefits.map((benefit, idx) => (
                            <li key={idx}>{benefit}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Eligibility */}
                      <div>
                        <h4 className="font-semibold text-slate-700 dark:text-slate-300 mb-2">Eligibility:</h4>
                        <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-400">
                          {policy.eligibility.map((criterion, idx) => (
                            <li key={idx}>{criterion}</li>
                          ))}
                        </ul>
                      </div>

                      {/* How to Apply */}
                      <div>
                        <h4 className="font-semibold text-slate-700 dark:text-slate-300 mb-2">How to Apply:</h4>
                        <p className="text-slate-600 dark:text-slate-400">{policy.howToApply}</p>
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Policies;
